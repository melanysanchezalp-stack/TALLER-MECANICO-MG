import { FaEdit, FaTrash } from 'react-icons/fa';
import './RepairHistory.css';

const badgeClass = {
  pendiente: 'badge badge-pendiente',
  en_proceso: 'badge badge-proceso',
  terminado: 'badge badge-terminado',
};

const statusLabel = {
  pendiente: 'Pendiente',
  en_proceso: 'En Proceso',
  terminado: 'Terminado',
};

const RepairHistory = ({ repairs, onEdit, onDelete }) => {
  if (repairs.length === 0) {
    return <p className="empty-message">No hay reparaciones registradas.</p>;
  }

  return (
    <div className="table-wrapper">
      <table className="table">
        <thead>
          <tr>
            <th>Vehículo</th>
            <th>Diagnóstico</th>
            <th>Costo</th>
            <th>Estado</th>
            <th>Fecha ingreso</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {repairs.map((repair) => (
            <tr key={repair._id}>
              <td>
                {repair.vehiculo
                  ? repair.vehiculo.marca + ' ' + repair.vehiculo.modelo
                  : 'N/A'}
              </td>
              <td>{repair.diagnostico}</td>
              <td>${repair.costo}</td>
              <td>
                <span className={badgeClass[repair.estado]}>
                  {statusLabel[repair.estado]}
                </span>
              </td>
              <td>{new Date(repair.fechaIngreso).toLocaleDateString('es-MX')}</td>
              <td className="table-actions">
                <button className="btn-icon edit" onClick={() => onEdit(repair)}>
                  <FaEdit />
                </button>
                <button className="btn-icon delete" onClick={() => onDelete(repair._id)}>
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

export default RepairHistory;