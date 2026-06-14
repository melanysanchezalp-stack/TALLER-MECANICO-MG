import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from '../components/ProtectedRoute/ProtectedRoute.jsx';

// Páginas públicas
import Home from '../pages/Home/Home.jsx';
import Services from '../pages/Services/Services.jsx';
import Appointment from '../pages/Appointment/Appointment.jsx';
import Contact from '../pages/Contact/Contact.jsx';
import Login from '../pages/Login/Login.jsx';
import NotFound from '../pages/NotFound/NotFound.jsx';

// Páginas del administrador (protegidas)
import Dashboard from '../pages/Dashboard/Dashboard.jsx';
import Clients from '../pages/Clients/Clients.jsx';
import Vehicles from '../pages/Vehicles/Vehicles.jsx';
import Repairs from '../pages/Repairs/Repairs.jsx';

const AppRouter = () => {
  return (
    <Routes>
      {/* Rutas públicas (Cliente) */}
      <Route path="/" element={<Home />} />
      <Route path="/servicios" element={<Services />} />
      <Route path="/agendar-cita" element={<Appointment />} />
      <Route path="/contacto" element={<Contact />} />
      <Route path="/login" element={<Login />} />

      {/* Rutas protegidas (Administrador) */}
      <Route element={<ProtectedRoute />}>
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/clientes" element={<Clients />} />
        <Route path="/admin/vehiculos" element={<Vehicles />} />
        <Route path="/admin/reparaciones" element={<Repairs />} />
      </Route>

      {/* 404 */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRouter;