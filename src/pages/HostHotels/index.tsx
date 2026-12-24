import { useEffect, useState } from 'react'
import { useFieldArray, useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { toast } from 'sonner'
import { FaHotel, FaListUl, FaPlus } from 'react-icons/fa'
import { Navbar } from '../../components/NavBar'
import { Footer } from '../../components/Footer'
import { BackNavigation } from '../../components/BackNavigation'
import { SkeletonPulse } from '../../components/Skeleton/styles'
import {
  createHostHotel,
  getMyHostHotels,
  type HostHotel,
  type HotelStatus,
} from '../../services/host'
import {
  ActionsBar,
  Container,
  EmptyState,
  Field,
  FormCard,
  GridTwo,
  Header,
  HotelListingCard,
  ListingsGrid,
  RoomBox,
  StatusBadge,
  TabButton,
  TabsRow,
} from './styles'

const roomSchema = z.object({
  title: z.string().trim().min(2, 'Informe o nome da categoria do quarto.'),
  subtitle: z.string().trim().optional(),
  pricePerNight: z.coerce.number().positive('O preço por diária deve ser maior que zero.'),
  capacity: z.coerce
    .number()
    .int('Capacidade deve ser um número inteiro.')
    .min(1, 'Mínimo de 1 hóspede.')
    .max(20, 'Máximo de 20 hóspedes.'),
  totalUnits: z.coerce
    .number()
    .int('Unidades deve ser um número inteiro.')
    .min(1, 'Informe pelo menos 1 unidade.')
    .max(500, 'Máximo de 500 unidades.'),
})

const hostHotelSchema = z.object({
  name: z.string().trim().min(3, 'O nome do hotel deve ter ao menos 3 caracteres.'),
  address: z.string().trim().min(5, 'Informe o endereço completo.'),
  city: z.string().trim().min(2, 'Informe a cidade.'),
  state: z.string().trim().min(2, 'Informe o estado (UF).'),
  description: z.string().trim().optional(),
  amenitiesText: z.string().trim().optional(),
  photosText: z
    .string()
    .trim()
    .min(1, 'Informe ao menos uma URL de imagem.')
    .refine(
      (val) => {
        const urls = val
          .split(/[\n,]+/)
          .map((u) => u.trim())
          .filter(Boolean)
        return (
          urls.length > 0 &&
          urls.every((u) => {
            try {
              new URL(u)
              return true
            } catch {
              return false
            }
          })
        )
      },
      { message: 'Informe URLs válidas separadas por vírgula ou quebra de linha.' },
    ),
  rooms: z.array(roomSchema).min(1, 'Adicione ao menos 1 quarto inicial.'),
})

type HostHotelFormValues = z.input<typeof hostHotelSchema>
type HostHotelParsedValues = z.output<typeof hostHotelSchema>

const STATUS_LABELS: Record<HotelStatus, string> = {
  PENDING_APPROVAL: 'Aguardando Aprovação',
  APPROVED: 'Aprovado',
  REJECTED: 'Rejeitado',
  PAUSED: 'Pausado',
}

export default function HostHotelsPage() {
  const [activeTab, setActiveTab] = useState<'create' | 'list'>('create')
  const [myHotels, setMyHotels] = useState<HostHotel[]>([])
  const [loadingHotels, setLoadingHotels] = useState(true)

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<HostHotelFormValues, unknown, HostHotelParsedValues>({
    resolver: zodResolver(hostHotelSchema),
    defaultValues: {
      name: '',
      address: '',
      city: '',
      state: '',
      description: '',
      amenitiesText: 'Wi-Fi, Café da manhã, Estacionamento',
      photosText: '',
      rooms: [
        {
          title: 'Suíte Standard',
          subtitle: 'Cama Queen, ar-condicionado e varanda',
          pricePerNight: 350,
          capacity: 2,
          totalUnits: 3,
        },
      ],
    },
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'rooms',
  })

  useEffect(() => {
    let cancelled = false

    async function loadHotels() {
      try {
        const data = await getMyHostHotels()
        if (!cancelled) {
          setMyHotels(data)
        }
      } catch {
        if (!cancelled) {
          toast.error('Não foi possível carregar seus anúncios.')
        }
      } finally {
        if (!cancelled) {
          setLoadingHotels(false)
        }
      }
    }

    void loadHotels()
    return () => {
      cancelled = true
    }
  }, [])

  const onSubmit = async (values: HostHotelParsedValues) => {
    const photos = values.photosText
      .split(/[\n,]+/)
      .map((u) => u.trim())
      .filter(Boolean)

    const amenities = (values.amenitiesText ?? '')
      .split(',')
      .map((a) => a.trim())
      .filter(Boolean)

    try {
      const created = await createHostHotel({
        name: values.name,
        address: values.address,
        city: values.city,
        state: values.state,
        description: values.description || undefined,
        photos,
        amenities,
        rooms: values.rooms.map((room) => ({
          title: room.title,
          subtitle: room.subtitle || undefined,
          pricePerNight: room.pricePerNight,
          capacity: room.capacity,
          totalUnits: room.totalUnits,
        })),
      })

      setMyHotels((prev) => [created, ...prev])
      reset()
      toast.success(
        created.status === 'APPROVED'
          ? 'Propriedade publicada e aprovada!'
          : 'Propriedade enviada para aprovação administrativa!',
      )
      setActiveTab('list')
    } catch {
      toast.error('Erro ao cadastrar propriedade. Verifique os dados informados.')
    }
  }

  return (
    <>
      <Navbar />
      <Container id="main-content" tabIndex={-1}>
        <BackNavigation />

        <Header>
          <h1>Anuncie seu Hotel</h1>
          <p>
            Cadastre sua propriedade na Hoster e acompanhe o status de aprovação dos seus anúncios.
          </p>
        </Header>

        <TabsRow role="tablist" aria-label="Gerenciamento de anúncios">
          <TabButton
            type="button"
            role="tab"
            aria-selected={activeTab === 'create'}
            $active={activeTab === 'create'}
            onClick={() => setActiveTab('create')}
          >
            <FaHotel aria-hidden="true" />
            Cadastrar Propriedade
          </TabButton>

          <TabButton
            type="button"
            role="tab"
            aria-selected={activeTab === 'list'}
            $active={activeTab === 'list'}
            onClick={() => setActiveTab('list')}
          >
            <FaListUl aria-hidden="true" />
            Meus Anúncios ({myHotels.length})
          </TabButton>
        </TabsRow>

        {activeTab === 'create' ? (
          <FormCard onSubmit={handleSubmit(onSubmit)} noValidate>
            <h2>Dados da Propriedade</h2>

            <GridTwo>
              <Field>
                <label htmlFor="host-hotel-name">Nome do hotel / pousada *</label>
                <input
                  id="host-hotel-name"
                  placeholder="Ex.: Pousada Vista Serra"
                  {...register('name')}
                />
                {errors.name && <span className="error-text">{errors.name.message}</span>}
              </Field>

              <Field>
                <label htmlFor="host-hotel-address">Endereço completo *</label>
                <input
                  id="host-hotel-address"
                  placeholder="Ex.: Rua das Flores, 250 - Centro"
                  {...register('address')}
                />
                {errors.address && <span className="error-text">{errors.address.message}</span>}
              </Field>
            </GridTwo>

            <GridTwo>
              <Field>
                <label htmlFor="host-hotel-city">Cidade *</label>
                <input id="host-hotel-city" placeholder="Ex.: Gramado" {...register('city')} />
                {errors.city && <span className="error-text">{errors.city.message}</span>}
              </Field>

              <Field>
                <label htmlFor="host-hotel-state">Estado (UF) *</label>
                <input id="host-hotel-state" placeholder="Ex.: RS" {...register('state')} />
                {errors.state && <span className="error-text">{errors.state.message}</span>}
              </Field>
            </GridTwo>

            <Field>
              <label htmlFor="host-hotel-description">Descrição</label>
              <textarea
                id="host-hotel-description"
                placeholder="Descreva os diferenciais, localização e experiência oferecida aos hóspedes..."
                {...register('description')}
              />
            </Field>

            <GridTwo>
              <Field>
                <label htmlFor="host-hotel-amenities">Comodidades (separadas por vírgula)</label>
                <input
                  id="host-hotel-amenities"
                  placeholder="Wi-Fi, Piscina, Café da manhã"
                  {...register('amenitiesText')}
                />
              </Field>

              <Field>
                <label htmlFor="host-hotel-photos">URLs das Fotos *</label>
                <textarea
                  id="host-hotel-photos"
                  placeholder="https://images.unsplash.com/photo-..."
                  {...register('photosText')}
                />
                <span className="hint-text">
                  Separe múltiplas URLs por vírgula ou quebra de linha.
                </span>
                {errors.photosText && (
                  <span className="error-text">{errors.photosText.message}</span>
                )}
              </Field>
            </GridTwo>

            <h2>Quartos Iniciais</h2>

            {fields.map((field, index) => (
              <RoomBox key={field.id}>
                <div className="room-header">
                  <strong>Quarto #{index + 1}</strong>
                  {fields.length > 1 && (
                    <button type="button" onClick={() => remove(index)}>
                      Remover quarto
                    </button>
                  )}
                </div>

                <GridTwo>
                  <Field>
                    <label htmlFor={`room-title-${index}`}>Nome da categoria *</label>
                    <input
                      id={`room-title-${index}`}
                      placeholder="Ex.: Suíte Master"
                      {...register(`rooms.${index}.title`)}
                    />
                    {errors.rooms?.[index]?.title && (
                      <span className="error-text">{errors.rooms[index]?.title?.message}</span>
                    )}
                  </Field>

                  <Field>
                    <label htmlFor={`room-subtitle-${index}`}>Subtítulo / Detalhes</label>
                    <input
                      id={`room-subtitle-${index}`}
                      placeholder="Ex.: Cama King e vista para o jardim"
                      {...register(`rooms.${index}.subtitle`)}
                    />
                  </Field>
                </GridTwo>

                <GridTwo>
                  <Field>
                    <label htmlFor={`room-price-${index}`}>Preço por diária (R$) *</label>
                    <input
                      id={`room-price-${index}`}
                      type="number"
                      min="1"
                      step="0.01"
                      {...register(`rooms.${index}.pricePerNight`)}
                    />
                    {errors.rooms?.[index]?.pricePerNight && (
                      <span className="error-text">
                        {errors.rooms[index]?.pricePerNight?.message}
                      </span>
                    )}
                  </Field>

                  <GridTwo>
                    <Field>
                      <label htmlFor={`room-capacity-${index}`}>Capacidade (hóspedes) *</label>
                      <input
                        id={`room-capacity-${index}`}
                        type="number"
                        min="1"
                        max="20"
                        {...register(`rooms.${index}.capacity`)}
                      />
                      {errors.rooms?.[index]?.capacity && (
                        <span className="error-text">{errors.rooms[index]?.capacity?.message}</span>
                      )}
                    </Field>

                    <Field>
                      <label htmlFor={`room-units-${index}`}>Unidades disponíveis *</label>
                      <input
                        id={`room-units-${index}`}
                        type="number"
                        min="1"
                        max="500"
                        {...register(`rooms.${index}.totalUnits`)}
                      />
                      {errors.rooms?.[index]?.totalUnits && (
                        <span className="error-text">
                          {errors.rooms[index]?.totalUnits?.message}
                        </span>
                      )}
                    </Field>
                  </GridTwo>
                </GridTwo>
              </RoomBox>
            ))}

            <ActionsBar>
              <button
                type="button"
                className="secondary-btn"
                onClick={() =>
                  append({
                    title: '',
                    subtitle: '',
                    pricePerNight: 300,
                    capacity: 2,
                    totalUnits: 1,
                  })
                }
              >
                <FaPlus aria-hidden="true" style={{ marginRight: 6 }} />
                Adicionar outro quarto
              </button>

              <button type="submit" className="submit-btn" disabled={isSubmitting}>
                {isSubmitting ? 'Enviando...' : 'Enviar para Aprovação'}
              </button>
            </ActionsBar>
          </FormCard>
        ) : loadingHotels ? (
          <ListingsGrid aria-busy="true">
            {[1, 2].map((item) => (
              <SkeletonPulse key={item} $height="290px" $radius="14px" />
            ))}
          </ListingsGrid>
        ) : myHotels.length === 0 ? (
          <EmptyState>
            <h3>Você ainda não cadastrou propriedades</h3>
            <p>Use a aba "Cadastrar Propriedade" para enviar seu primeiro hotel para análise.</p>
          </EmptyState>
        ) : (
          <ListingsGrid>
            {myHotels.map((hotel) => (
              <HotelListingCard key={hotel.id}>
                {hotel.photos[0] && (
                  <img className="cover-img" src={hotel.photos[0]} alt={hotel.name} />
                )}
                <div className="card-body">
                  <div className="card-top">
                    <h3>{hotel.name}</h3>
                    <StatusBadge $status={hotel.status}>{STATUS_LABELS[hotel.status]}</StatusBadge>
                  </div>

                  <p className="location">
                    {hotel.city}, {hotel.state} • {hotel.address}
                  </p>

                  <span className="rooms-summary">
                    {hotel.rooms.length}{' '}
                    {hotel.rooms.length === 1 ? 'categoria de quarto' : 'categorias de quarto'}
                    {hotel.price ? ` • A partir de R$ ${hotel.price.toFixed(2)}/noite` : ''}
                  </span>

                  {hotel.status === 'REJECTED' && hotel.rejectionReason && (
                    <div className="rejection-box" role="alert">
                      <strong>Motivo da rejeição:</strong> {hotel.rejectionReason}
                    </div>
                  )}
                </div>
              </HotelListingCard>
            ))}
          </ListingsGrid>
        )}
      </Container>
      <Footer />
    </>
  )
}
