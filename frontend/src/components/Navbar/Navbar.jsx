import { Link, NavLink } from 'react-router-dom';
import { FaWrench, FaPhoneAlt, FaSignOutAlt } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext.jsx';
import './Navbar.css';

const Navbar = () => {
  const { isAuthenticated, logout } = useAuth();

  return (
    <header className="navbar">
      <div className="container navbar-content">
        <Link to="/" className="navbar-logo">
          <FaWrench className="navbar-icon" />
          <span>TALLER<br />MECÁNICO</span>
        </Link>

        <nav className="navbar-links">
          <NavLink to="/">Inicio</NavLink>
          <NavLink to="/servicios">Servicios</NavLink>
          <NavLink to="/agendar-cita">Agendar Cita</NavLink>
          <NavLink to="/contacto">Contacto</NavLink>
          {isAuthenticated ? (
            <>
              <NavLink to="/admin">Panel Admin</NavLink>
              <button className="btn-logout" onClick={logout}>
                <FaSignOutAlt /> Salir
              </button>
            </>
          ) : (
            <NavLink to="/login">Admin</NavLink>
          )}
        </nav>

        <a href="tel:5512345678" className="navbar-phone">
          <FaPhoneAlt /> 55 1234 5678
        </a>
      </div>
    </header>
  );
};

export default Navbar;