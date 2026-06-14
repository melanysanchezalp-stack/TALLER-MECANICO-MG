import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaUsers, FaCar, FaClock, FaCheckCircle,
  FaWrench, FaUserCog, FaSpinner, FaTools, FaExclamationTriangle
} from 'react-icons/fa';
import Navbar from '../../components/Navbar/Navbar.jsx';
import { getClients } from '../../services/clientService';
import { getVehicles } from '../../services/vehicleService';
import { getRepairs } from '../../services/repairService';
import './Dashboard.css';

const statusBadge = {
  pendiente: 'badge badge-pendiente',
  en_proceso: 'badge badge-proceso',
  terminado: 'badge badge-terminado',
};

const statusLabel = {
  pendiente: 'Pendiente',
  en_proceso: 'En Proceso',
  terminado: 'Terminado',
};

// Simula el estado actual de los mecánicos
const mechanicsMock = [
  { nombre: 'Carlos Ramírez', especialidad: 'Mecánica general', estado: 'disponible', avatar: 'CR' },
  { nombre: 'Miguel Ángel Torres', especialidad: 'Frenos y suspensión', estado: 'ocupado', avatar: 'MT' },
  { nombre: 'Luis Hernández', especialidad: 'Diagnóstico electrónico', estado: 'ocupado', avatar: 'LH' },
  { nombre: 'Pedro Sánchez', especialidad: 'Mantenimiento', estado: 'disponible', avatar: 'PS' },
];

const mechanicStatusEmoji = {
  disponible: { icon: <FaCheckCircle />, label: 'Disponible', css: 'mechanic-available' },
  ocupado: { icon: <FaSpinner />, label: 'En servicio', css: 'mechanic-busy' },
};

const Dashboard = () => {
  const [stats, setStats] = useState({ clients: 0, vehicles: 0, pending: 0, finished: 0 });
  const [pendingRepairs, setPendingRepairs] = useState([]);
  const [vehiclesInWorkshop, setVehiclesInWorkshop] = useState([]);
  const [mechanics, setMechanics] = useState(mechanicsMock);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const [clients, vehicles, repairs] = await Promise.all([
          getClients(),
          getVehicles(),
          getRepairs(),
        ]);

        const pending = repairs.filter((r) => r.estado !== 'terminado');
        const inProgress = repairs.filter((r) => r.estado === 'en_proceso');

        setStats({
          clients: clients.length,
          vehicles: vehicles.length,
          pending: pending.length,
          finished: repairs.filter((r) => r.estado === 'terminado').length,
        });

        // Servicios pendientes (ordenados: en_proceso primero)
        setPendingRepairs(
          pending.sort((a, b) => {
            if (a.estado === 'en_proceso' && b.estado !== 'en_proceso') return -1;
            if (a.estado !== 'en_proceso' && b.estado === 'en_proceso') return 1;
            return 0;
          })
        );

        // Vehículos actualmente en taller
        const workshopVehicleIds = new Set(inProgress.map((r) => r.vehiculo?._id));
        setVehiclesInWorkshop(
          vehicles.filter((v) => workshopVehicleIds.has(v._id))
        );

        // Simular mecánicos ocupados según reparaciones en proceso
        const busyCount = Math.min(inProgress.length, mechanicsMock.length);
        setMechanics(
          mechanicsMock.map((m, i) => ({
            ...m,
            estado: i < busyCount ? 'ocupado' : 'disponible',
          }))
        );
      } finally {
        setLoading(false);
      }
    };
    loadStats();
  }, []);

  const cards = [
    { icon: <FaUsers />, label: 'Clientes registrados', value: stats.clients, link: '/admin/clientes', color: 'blue' },
    { icon: <FaCar />, label: 'Vehículos registrados', value: stats.vehicles, link: '/admin/vehiculos', color: 'amber' },
    { icon: <FaClock />, label: 'Servicios pendientes', value: stats.pending, link: '/admin/reparaciones', color: 'red' },
    { icon: <FaCheckCircle />, label: 'Servicios terminados', value: stats.finished, link: '/admin/reparaciones', color: 'green' },
  ];

  if (loading) {
    return (
      <>
        <Navbar />
        <main className="container dashboard-page">
          <h1 className="page-title">Panel Administrador</h1>
          <div className="dashboard-loading">
            <FaSpinner className="spinning" /> Cargando panel...
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="container dashboard-page">
        <h1 className="page-title">Panel Administrador</h1>

        {/* ── Tarjetas de resumen ── */}
        <div className="stats-grid">
          {cards.map((card) => (
            <Link to={card.link} key={card.label} className={'stat-card stat-' + card.color}>
              <div className="stat-icon">{card.icon}</div>
              <div>
                <span className="stat-value">{card.value}</span>
                <span className="stat-label">{card.label}</span>
              </div>
            </Link>
          ))}
        </div>

        {/* ── Sección inferior: 3 columnas ── */}
        <div className="dashboard-panels">

          {/* Columna 1: Servicios pendientes */}
          <section className="dashboard-panel">
            <h2 className="panel-title">
              <FaExclamationTriangle className="panel-title-icon" />
              Servicios Pendientes
            </h2>
            {pendingRepairs.length === 0 ? (
              <p className="panel-empty">No hay servicios pendientes.</p>
            ) : (
              <ul className="pending-list">
                {pendingRepairs.map((repair) => (
                  <li key={repair._id} className="pending-item">
                    <div className="pending-info">
                      <span className="pending-vehicle">
                        {repair.vehiculo
                          ? repair.vehiculo.marca + ' ' + repair.vehiculo.modelo
                          : 'Sin vehículo'}
                      </span>
                      <span className="pending-diag">{repair.diagnostico}</span>
                    </div>
                    <span className={statusBadge[repair.estado]}>
                      {statusLabel[repair.estado]}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Columna 2: Vehículos en taller */}
          <section className="dashboard-panel">
            <h2 className="panel-title">
              <FaTools className="panel-title-icon" />
              Vehículos en Taller
            </h2>
            {vehiclesInWorkshop.length === 0 ? (
              <p className="panel-empty">No hay vehículos en taller.</p>
            ) : (
              <ul className="workshop-list">
                {vehiclesInWorkshop.map((vehicle) => (
                  <li key={vehicle._id} className="workshop-item">
                    <div className="workshop-avatar">
                      <FaCar />
                    </div>
                    <div className="workshop-info">
                      <strong>{vehicle.marca} {vehicle.modelo}</strong>
                      <span>{vehicle.anio} · Placa {vehicle.placa}</span>
                      <span className="workshop-owner">
                        Cliente: {vehicle.cliente?.nombre || 'Sin asignar'}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Columna 3: Estado de mecánicos */}
          <section className="dashboard-panel">
            <h2 className="panel-title">
              <FaUserCog className="panel-title-icon" />
              Estado de Mecánicos
            </h2>
            <ul className="mechanic-list">
              {mechanics.map((m) => {
                const status = mechanicStatusEmoji[m.estado];
                return (
                  <li key={m.nombre} className="mechanic-item">
                    <div className={'mechanic-avatar ' + status.css}>{m.avatar}</div>
                    <div className="mechanic-info">
                      <strong>{m.nombre}</strong>
                      <span>{m.especialidad}</span>
                    </div>
                    <span className={'mechanic-status ' + status.css}>
                      {status.icon} {status.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </section>

        </div>
      </main>
    </>
  );
};

export default Dashboard;