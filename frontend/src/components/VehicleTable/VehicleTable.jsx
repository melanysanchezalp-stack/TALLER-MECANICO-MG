import { FaEdit, FaTrash } from 'react-icons/fa';
import './VehicleTable.css';

const VehicleTable = ({ vehicles, onEdit, onDelete }) => {
  if (vehicles.length === 0) {
    return <p className="empty-message">No hay vehículos registrados.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Marca</th>
            <th>Modelo</th>
            <th>Año</th>
            <th>Placa</th>
            <th>Cliente</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {vehicles.map((vehicle) => (
            <tr key={vehicle._id}>
              <td>{vehicle.marca}</td>
              <td>{vehicle.modelo}</td>
              <td>{vehicle.anio}</td>
              <td>{vehicle.placa}</td>
              <td>{vehicle.cliente?.nombre || 'Sin asignar'}</td>
              <td className="table-actions">
                <button className="btn-icon edit" onClick={() => onEdit(vehicle)}>
                  <FaEdit />
                </button>
                <button className="btn-icon delete" onClick={() => onDelete(vehicle._id)}>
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

export default VehicleTable;