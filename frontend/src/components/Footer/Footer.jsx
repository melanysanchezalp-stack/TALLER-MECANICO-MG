import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp, FaInstagram } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <h4>CONTÁCTANOS</h4>
          <p><FaMapMarkerAlt /> Av. Siempre Viva 123, Ciudad, CP 12345</p>
          <p><FaPhoneAlt /> 55 1234 5678</p>
          <p><FaEnvelope /> contacto@tallermecanico.com</p>
        </div>
        <div>
          <h4>HORARIOS</h4>
          <p>Lunes a Viernes: 8:00 am - 6:00 pm</p>
          <p>Sábado: 9:00 am - 2:00 pm</p>
          <p>Domingo: Cerrado</p>
        </div>
        <div>
          <h4>SÍGUENOS</h4>
          <p><FaWhatsapp /> 55 1234 5678</p>
          <p><FaInstagram /> @tallermecanico</p>
        </div>
      </div>
      <div className="footer-bottom">
        © 2024 Taller Mecánico. Todos los derechos reservados.
      </div>
    </footer>
  );
};

export default Footer;