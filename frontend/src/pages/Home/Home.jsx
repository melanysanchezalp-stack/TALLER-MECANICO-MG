import { FaCar, FaTools, FaOilCan, FaCog, FaCircle, FaShieldAlt, FaMedal, FaUserFriends, FaDollarSign } from 'react-icons/fa';
import Navbar from '../../components/Navbar/Navbar.jsx';
import Hero from '../../components/Hero/Hero.jsx';
import ServiceCard from '../../components/ServiceCard/ServiceCard.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import './Home.css';

const services = [
  { icon: <FaCar />, title: 'Diagnóstico', description: 'Escaneo y diagnóstico por computadora.' },
  { icon: <FaTools />, title: 'Mecánica General', description: 'Reparación de motor, frenos, suspensión y más.' },
  { icon: <FaOilCan />, title: 'Mantenimiento', description: 'Cambio de aceite, filtros y revisión preventiva.' },
  { icon: <FaCog />, title: 'Frenos', description: 'Revisión y reparación de sistema de frenos.' },
  { icon: <FaCircle />, title: 'Llantas', description: 'Venta, montaje y alineación.' },
];

const reasons = [
  { icon: <FaShieldAlt />, title: 'Confianza', text: 'Trabajamos con honestidad y transparencia.' },
  { icon: <FaMedal />, title: 'Experiencia', text: 'Más de 10 años brindando el mejor servicio.' },
  { icon: <FaUserFriends />, title: 'Atención Personalizada', text: 'Escuchamos las necesidades y te asesoramos.' },
  { icon: <FaDollarSign />, title: 'Precios Justos', text: 'Calidad garantizada a precios competitivos.' },
];

const Home = () => {
  return (
    <>
      <Navbar />
      <Hero />

      <section className="section container">
        <h2 className="section-title">NUESTROS SERVICIOS</h2>
        <div className="services-grid">
          {services.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <h2 className="section-title">¿POR QUÉ ELEGIRNOS?</h2>
          <div className="reasons-grid">
            {reasons.map((reason) => (
              <div key={reason.title} className="reason-card">
                <div className="reason-icon">{reason.icon}</div>
                <h3>{reason.title}</h3>
                <p>{reason.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;