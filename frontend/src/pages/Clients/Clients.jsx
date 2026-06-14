import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { FaPlus, FaSearch } from 'react-icons/fa';
import Navbar from '../../components/Navbar/Navbar.jsx';
import ClientTable from '../../components/ClientTable/ClientTable.jsx';
import {
  getClients,
  createClient,
  updateClient,
  deleteClient,
} from '../../services/clientService';
import './Clients.css';

const emptyForm = { nombre: '', telefono: '', correo: '', direccion: '' };

const Clients = () => {
  const [clients, setClients] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const loadClients = async () => {
    const data = await getClients();
    setClients(data);
  };

  useEffect(() => {
    loadClients();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.nombre.trim() || !form.telefono.trim()) {
      toast.error('Nombre y teléfono son obligatorios');
      return;
    }

    try {
      if (editingId) {
        await updateClient(editingId, form);
        toast.success('Cliente actualizado');
      } else {
        await createClient(form);
        toast.success('Cliente registrado');
      }
      setForm(emptyForm);
      setEditingId(null);
      setShowForm(false);
      loadClients();
    } catch (err) {
      toast.error('Ocurrió un error al guardar');
    }
  };

  const handleEdit = (client) => {
    setForm({
      nombre: client.nombre,
      telefono: client.telefono,
      correo: client.correo,
      direccion: client.direccion,
    });
    setEditingId(client._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('¿Eliminar este cliente?')) return;
    await deleteClient(id);
    toast.success('Cliente eliminado');
    loadClients();
  };

  const filtered = clients.filter((c) =>
    c.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />
      <main className="container crud-page">
        <div className="crud-header">
          <h1 className="page-title">Gestión de Clientes</h1>
          <button className="btn btn-primary" onClick={() => setShowForm(!showForm)}>
            <FaPlus /> Nuevo Cliente
          </button>
        </div>

        {showForm && (
          <form className="crud-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>Nombre</label>
                <input name="nombre" value={form.nombre} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Teléfono</label>
                <input name="telefono" value={form.telefono} onChange={handleChange} />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Correo</label>
                <input type="email" name="correo" value={form.correo} onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Dirección</label>
                <input name="direccion" value={form.direccion} onChange={handleChange} />
              </div>
            </div>
            <button type="submit" className="btn btn-primary">
              {editingId ? 'Actualizar' : 'Guardar'}
            </button>
          </form>
        )}

        <div className="search-bar">
          <FaSearch />
          <input
            placeholder="Buscar cliente por nombre..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <ClientTable clients={filtered} onEdit={handleEdit} onDelete={handleDelete} />
      </main>
    </>
  );
};

export default Clients;