import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { FaPlus } from 'react-icons/fa';
import Navbar from '../../components/Navbar/Navbar.jsx';
import VehicleTable from '../../components/VehicleTable/VehicleTable.jsx';
import {
  getVehicles,
  createVehicle,
  updateVehicle,
  deleteVehicle,
} from '../../services/vehicleService';
import { getClients } from '../../services/clientService';
import '../Clients/Clients.css';

const emptyForm = { marca: '', modelo: '', anio: '', placa: '', cliente: '' };

const Vehicles = () => {
  const [vehicles, setVehicles] = useState([]);
  const [clients, setClients] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const loadData = async () => {
    const [vehicleData, clientData] = await Promise.all([getVehicles(), getClients()]);
    setVehicles(vehicleData);
    setClients(clientData);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.marca || !form.modelo || !form.placa || !form.cliente) {
      toast.error('Completa todos los campos obligatorios');
      return;
    }

    try {
      if (editingId) {
        await updateVehicle(editingId, form);
        toast.success('Vehículo actualizado');
      } else {
        await createVehicle(form);
        toast.success('Vehículo registrado');
      }
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      loadData();
    } catch (err) {
      toast.error('Ocurrió un error al guardar');
    }
  };

  const handleEdit = (vehicle) => {
    setForm({
      marca: vehicle.marca,
      modelo: vehicle.modelo,
      anio: vehicle.anio,
      placa: vehicle.placa,
      cliente: vehicle.cliente?._id || '',
    });
    setEditingId(vehicle._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este vehículo?')) return;
    await deleteVehicle(id);
    toast.success('Vehículo eliminado');
    loadData();
  };

  return (
    <>
      <Navbar />
      <main className="container crud-page">
        <div className="crud-header">
          <h1 className="page-title">Gestión de Vehículos</h1>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <FaPlus /> Nuevo Vehículo
          </button>
        </div>

        {showForm && (
          <form className="crud-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Marca</label>
                <input name="marca" value={form.marca} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Modelo</label>
                <input name="modelo" value={form.modelo} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Año</label>
                <input type="number" name="anio" value={form.anio} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Placa</label>
                <input name="placa" value={form.placa} onChange={handleChange} />
              </div>
            </div>
            <div className="form-group">
              <label>Cliente</label>
              <select name="cliente" value={form.cliente} onChange={handleChange}>
                <option value="">-- Selecciona un cliente --</option>
                {clients.map((c) => (
                  <option key={c._id} value={c._id}>{c.nombre}</option>
                ))}
              </select>
            </div>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Actualizar' : 'Guardar'}
            </button>
          </form>
        )}

        <VehicleTable vehicles={vehicles} onEdit={handleEdit} onDelete={handleDelete} />
      </main>
    </>
  );
};

export default Vehicles;