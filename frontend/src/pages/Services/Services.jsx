import { FaCar, FaTools, FaOilCan, FaCog, FaCircle } from 'react-icons/fa';
import Navbar from '../../components/Navbar/Navbar.jsx';
import Footer from '../../components/Footer/Footer.jsx';
import ServiceCard from '../../components/ServiceCard/ServiceCard.jsx';
import './Services.css';

const allServices = [
  { icon: <FaCar />, title: 'Diagnóstico', description: 'Escaneo y diagnóstico por computadora.', price: 350 },
  { icon: <FaTools />, title: 'Mecánica General', description: 'Reparación de motor, frenos y suspensión.', price: 800 },
  { icon: <FaOilCan />, title: 'Mantenimiento', description: 'Cambio de aceite, filtros y revisión.', price: 600 },
  { icon: <FaCog />, title: 'Frenos', description: 'Revisión y reparación de frenos.', price: 500 },
  { icon: <FaCircle />, title: 'Llantas', description: 'Venta, montaje y alineación.', price: 400 },
];

const Services = () => {
  return (
    <>
      <Navbar />
      <main className="container services-page">
        <h1 className="page-title">Servicios y Precios</h1>
        <div className="services-grid">
          {allServices.map((service) => (
            <ServiceCard key={service.title} {...service} />
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default Services;