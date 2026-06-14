import { useState } from 'react';
import { toast } from 'react-toastify';
import { createAppointment } from '../../services/repairService';
import './AppointmentForm.css';

const initialForm = {
  nombre: '',
  telefono: '',
  correo: '',
  marca: '',
  modelo: '',
  anio: '',
  servicio: '',
  fecha: '',
  hora: '',
};

const AppointmentForm = () => {
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    if (!form.nombre.trim()) return 'El nombre es obligatorio';
    if (!/^[0-9]{10}$/.test(form.telefono)) return 'El teléfono debe tener 10 dígitos';
    if (!form.correo.includes('@')) return 'El correo no es válido';
    if (!form.servicio) return 'Selecciona un servicio';
    if (!form.fecha || !form.hora) return 'Selecciona fecha y hora';
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validate();
    if (error) {
      toast.error(error);
      return;
    }

    try {
      setLoading(true);
      await createAppointment(form);
      toast.success('¡Cita registrada con éxito! Te contactaremos pronto.');
      setForm(initialForm);
    } catch (err) {
      toast.error('Error al registrar la cita. Intenta de nuevo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="appointment-form" onSubmit={handleSubmit}>
      <h2>Solicita tu Cita</h2>

      <div className="form-row">
        <div className="form-group">
          <label>Nombre completo</label>
          <input name="nombre" value={form.nombre} onChange={handleChange} placeholder="Juan Pérez" />
        </div>
        <div className="form-group">
          <label>Teléfono</label>
          <input name="telefono" value={form.telefono} onChange={handleChange} placeholder="5512345678" />
        </div>
      </div>

      <div className="form-group">
        <label>Correo electrónico</label>
        <input type="email" name="correo" value={form.correo} onChange={handleChange} placeholder="correo@ejemplo.com" />
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Marca</label>
          <input name="marca" value={form.marca} onChange={handleChange} placeholder="Toyota" />
        </div>
        <div className="form-group">
          <label>Modelo</label>
          <input name="modelo" value={form.modelo} onChange={handleChange} placeholder="Corolla" />
        </div>
        <div className="form-group">
          <label>Año</label>
          <input type="number" name="anio" value={form.anio} onChange={handleChange} placeholder="2020" />
        </div>
      </div>

      <div className="form-group">
        <label>Servicio requerido</label>
        <select name="servicio" value={form.servicio} onChange={handleChange}>
          <option value="">-- Selecciona un servicio --</option>
          <option value="diagnostico">Diagnóstico</option>
          <option value="mecanica_general">Mecánica general</option>
          <option value="mantenimiento">Mantenimiento</option>
          <option value="frenos">Frenos</option>
          <option value="llantas">Llantas</option>
        </select>
      </div>

      <div className="form-row">
        <div className="form-group">
          <label>Fecha</label>
          <input type="date" name="fecha" value={form.fecha} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Hora</label>
          <input type="time" name="hora" value={form.hora} onChange={handleChange} />
        </div>
      </div>

      <button type="submit" className="btn btn-primary" disabled={loading}>
        {loading ? 'Enviando...' : 'Confirmar Cita'}
      </button>
    </form>
  );
};

export default AppointmentForm;