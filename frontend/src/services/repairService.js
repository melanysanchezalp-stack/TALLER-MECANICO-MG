import api from './api';

export const getRepairs = async () => {
  const { data } = await api.get('/repairs');
  return data;
};

export const getRepairById = async (id) => {
  const { data } = await api.get('/repairs/' + id);
  return data;
};

export const createRepair = async (repair) => {
  const { data } = await api.post('/repairs', repair);
  return data;
};

export const updateRepair = async (id, repair) => {
  const { data } = await api.put('/repairs/' + id, repair);
  return data;
};

export const deleteRepair = async (id) => {
  const { data } = await api.delete('/repairs/' + id);
  return data;
};

// Crear cita pública (cliente solicita servicio desde la web)
export const createAppointment = async (appointment) => {
  const { data } = await api.post('/appointments', appointment);
  return data;
};