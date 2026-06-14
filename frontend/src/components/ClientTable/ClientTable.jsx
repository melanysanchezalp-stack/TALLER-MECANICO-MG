import { FaEdit, FaTrash } from 'react-icons/fa';
import './ClientTable.css';

const ClientTable = ({ clients, onEdit, onDelete }) => {
  if (clients.length === 0) {
    return <p className="empty-message">No hay clientes registrados.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Teléfono</th>
            <th>Correo</th>
            <th>Dirección</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {clients.map((client) => (
            <tr key={client._id}>
              <td>{client.nombre}</td>
              <td>{client.telefono}</td>
              <td>{client.correo}</td>
              <td>{client.direccion}</td>
              <td className="table-actions">
                <button className="btn-icon edit" onClick={() => onEdit(client)}>
                  <FaEdit />
                </button>
                <button className="btn-icon delete" onClick={() => onDelete(client._id)}>
                  <FaTrash />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ClientTable;