import { Link } from 'react-router-dom';
import { FaCalendarCheck } from 'react-icons/fa';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-text">
          <h1>CUIDAMOS TU AUTO,<br />COMO SI FUERA NUESTRO</h1>
          <p>
            Mecánica general, diagnóstico, mantenimiento y más.
            Confianza, calidad y honestidad.
          </p>
          <Link to="/agendar-cita" className="btn btn-primary">
            <FaCalendarCheck /> AGENDAR CITA
          </Link>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80"
            alt="Taller mecánico"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;