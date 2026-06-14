import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { FaPlus } from 'react-icons/fa';
import Navbar from '../../components/Navbar/Navbar.jsx';
import RepairHistory from '../../components/RepairHistory/RepairHistory.jsx';
import {
  getRepairs,
  createRepair,
  updateRepair,
  deleteRepair,
} from '../../services/repairService';
import { getVehicles } from '../../services/vehicleService';
import '../Clients/Clients.css';

const emptyForm = { vehiculo: '', diagnostico: '', costo: '', estado: 'pendiente' };

const Repairs = () => {
  const [repairs, setRepairs] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const loadData = async () => {
    const [repairData, vehicleData] = await Promise.all([getRepairs(), getVehicles()]);
    setRepairs(repairData);
    setVehicles(vehicleData);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.vehiculo || !form.diagnostico || !form.costo) {
      toast.error('Completa todos los campos');
      return;
    }

    try {
      if (editingId) {
        await updateRepair(editingId, form);
        toast.success('Reparación actualizada');
      } else {
        await createRepair(form);
        toast.success('Reparación registrada');
      }
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      loadData();
    } catch (err) {
      toast.error('Ocurrió un error al guardar');
    }
  };

  const handleEdit = (repair) => {
    setForm({
      vehiculo: repair.vehiculo?._id || '',
      diagnostico: repair.diagnostico,
      costo: repair.costo,
      estado: repair.estado,
    });
    setEditingId(repair._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar esta reparación?')) return;
    await deleteRepair(id);
    toast.success('Reparación eliminada');
    loadData();
  };

  return (
    <>
      <Navbar />
      <main className="container crud-page">
        <div className="crud-header">
          <h1 className="page-title">Gestión de Reparaciones</h1>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <FaPlus /> Nueva Reparación
          </button>
        </div>

        {showForm && (
          <form className="crud-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Vehículo</label>
              <select name="vehiculo" value={form.vehiculo} onChange={handleChange}>
                <option value="">-- Selecciona un vehículo --</option>
                {vehicles.map((v) => (
                  <option key={v._id} value={v._id}>
                    {v.marca} {v.modelo} - {v.placa}
                  </option>
                ))}
              </select>
            </div>
            <div className="form-group">
              <label>Diagnóstico</label>
              <textarea name="diagnostico" rows="3" value={form.diagnostico} onChange={handleChange} />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Costo</label>
                <input type="number" name="costo" value={form.costo} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Estado</label>
                <select name="estado" value={form.estado} onChange={handleChange}>
                  <option value="pendiente">Pendiente</option>
                  <option value="en_proceso">En Proceso</option>
                  <option value="terminado">Terminado</option>
                </select>
              </div>
            </div>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Actualizar' : 'Guardar'}
            </button>
          </form>
        )}

        <RepairHistory repairs={repairs} onEdit={handleEdit} onDelete={handleDelete} />
      </main>
    </>
  );
};

export default Repairs;