import { FaFacebookF, FaXTwitter, FaInstagram, FaYoutube } from 'react-icons/fa6'
import { Container } from './styles'

export function HotelFooter() {
  return (
    <Container>
      <h4>Hoster Hotelarias</h4>
      <p>
        Somos uma empresa que nasceu no ano de 1998, cuja a missão é entregar aos nossos clientes e
        parceiros os melhores lugares para ter um lazer e um descanso excelente e merecido.
      </p>
      <p>
        <a href="#" title="Facebook" aria-label="Facebook">
          <i className="facebook" aria-hidden="true">
            <FaFacebookF />
          </i>
        </a>
        <a href="#" title="Twitter" aria-label="Twitter">
          <i className="x" aria-hidden="true">
            <FaXTwitter />
          </i>
        </a>
        <a href="#" title="Instagram" aria-label="Instagram">
          <i className="instagram" aria-hidden="true">
            <FaInstagram />
          </i>
        </a>
        <a href="#" title="Youtube" aria-label="Youtube">
          <i className="youtube" aria-hidden="true">
            <FaYoutube />
          </i>
        </a>
      </p>
    </Container>
  )
}
