import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router-dom'

import MainPage from './pages/Main'
import { ProtectedRoute } from './components/ProtectedRoute'

const AdminRoute = lazy(() =>
  import('./components/AdminRoute').then((m) => ({ default: m.AdminRoute })),
)
const AdminLayout = lazy(() => import('./pages/Admin/AdminLayout'))
const AdminDashboardPage = lazy(() => import('./pages/Admin/Dashboard'))
const AdminBroadcastPage = lazy(() => import('./pages/Admin/Broadcast'))

const LoginPage = lazy(() => import('./pages/Login'))
const ReservationPage = lazy(() => import('./pages/Reservation'))
const AllHotelsPage = lazy(() => import('./pages/AllHotels'))
const SearchResultPage = lazy(() => import('./pages/SearchResult'))
const PaymentPage = lazy(() => import('./pages/PaymentPage'))

const ProfilePage = lazy(() => import('./pages/Profile').then((m) => ({ default: m.ProfilePage })))
const TermsPage = lazy(() => import('./pages/Terms').then((m) => ({ default: m.TermsPage })))
const PrivacyPage = lazy(() => import('./pages/Privacy').then((m) => ({ default: m.PrivacyPage })))
const HelpPage = lazy(() => import('./pages/Help').then((m) => ({ default: m.HelpPage })))
const TermsOfUsePage = lazy(() =>
  import('./pages/TermsOfUse').then((m) => ({ default: m.TermsOfUsePage })),
)
const MyBookingsPage = lazy(() =>
  import('./pages/MyBookings').then((m) => ({ default: m.MyBookingsPage })),
)
const FavoritesPage = lazy(() =>
  import('./pages/Favorites').then((m) => ({ default: m.FavoritesPage })),
)

function RouteFallback() {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        minHeight: '60vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#5C4033',
        fontSize: '0.95rem',
      }}
    >
      Carregando página...
    </div>
  )
}

export function AppRoutes() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        {/* Rotas públicas */}
        <Route path="/" element={<MainPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/hoteis/:category" element={<AllHotelsPage />} />
        <Route path="/resultado" element={<SearchResultPage />} />

        {/* Rota de Pré-reserva (Mantém o usuário na tela e abre o Modal) */}
        <Route
          path="/pre-reserva/:hotelId"
          element={
            <ProtectedRoute
              keepOnPage={true}
              message="Faça login para continuar com a reserva da acomodação."
            >
              <ReservationPage />
            </ProtectedRoute>
          }
        />

        {/* Rota de Confirmação & Pagamento */}
        <Route
          path="/pagamento/:bookingId"
          element={
            <ProtectedRoute
              keepOnPage={true}
              message="Faça login para concluir o pagamento da sua reserva."
            >
              <PaymentPage />
            </ProtectedRoute>
          }
        />

        {/* Rotas institucionais do Rodapé */}
        <Route path="/termos" element={<TermsPage />} />
        <Route path="/privacidade" element={<PrivacyPage />} />
        <Route path="/ajuda" element={<HelpPage />} />
        <Route path="/termos-de-uso" element={<TermsOfUsePage />} />

        {/* Rotas de Conta Protegidas (Redirecionam para a Home e abrem o Modal) */}
        <Route
          path="/perfil"
          element={
            <ProtectedRoute message="Faça login para acessar o painel da sua conta.">
              <ProfilePage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/minhas-viagens"
          element={
            <ProtectedRoute message="Faça login para visualizar o histórico de suas viagens.">
              <MyBookingsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/favoritos"
          element={
            <ProtectedRoute message="Faça login para consultar suas acomodações favoritas.">
              <FavoritesPage />
            </ProtectedRoute>
          }
        />

        {/* Painel Administrativo (Code Splitting isolado via React.lazy) */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route index element={<AdminDashboardPage />} />
          <Route path="broadcast" element={<AdminBroadcastPage />} />
          <Route
            path="configuracoes"
            element={
              <div>
                <h1>Configurações do Sistema</h1>
                <p>Parâmetros dinâmicos de negócio disponíveis na próxima etapa.</p>
              </div>
            }
          />
          <Route
            path="auditoria"
            element={
              <div>
                <h1>Auditoria Unificada</h1>
                <p>Consulta de reservas, usuários e hotéis disponível na próxima etapa.</p>
              </div>
            }
          />
        </Route>
      </Routes>
    </Suspense>
  )
}
