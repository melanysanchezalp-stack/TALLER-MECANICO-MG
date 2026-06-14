import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp, FaClock } from 'react-icons/fa';
import Navbar from '../../components/Navbar/Navbar.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import './Contact.css';

const Contact = () => {
  return (
    <>
      <Navbar />
      <main className="container contact-page">
        <h1 className="page-title">Contacto</h1>
        <div className="contact-grid">
          <div className="contact-card">
            <FaMapMarkerAlt className="contact-icon" />
            <h3>Dirección</h3>
            <p>Av. Siempre Viva 123, Ciudad, CP 12345</p>
          </div>
          <div className="contact-card">
            <FaPhoneAlt className="contact-icon" />
            <h3>Teléfono</h3>
            <p>55 1234 5678</p>
          </div>
          <div className="contact-card">
            <FaEnvelope className="contact-icon" />
            <h3>Correo</h3>
            <p>contacto@tallermecanico.com</p>
          </div>
          <div className="contact-card">
            <FaClock className="contact-icon" />
            <h3>Horarios</h3>
            <p>Lun - Vie: 8:00 am - 6:00 pm</p>
            <p>Sábado: 9:00 am - 2:00 pm</p>
          </div>
        </div>
        <a
          href="https://wa.me/5215512345678"
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-primary whatsapp-btn"
        >
          <FaWhatsapp /> Escríbenos por WhatsApp
        </a>
      </main>
      <Footer />
    </>
  );
};

export default Contact;