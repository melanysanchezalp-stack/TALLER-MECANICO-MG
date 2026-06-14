import api from './api';

export const getVehicles = async () => {
  const { data } = await api.get('/vehicles');
  return data;
};

export const getVehicleById = async (id) => {
  const { data } = await api.get('/vehicles/' + id);
  return data;
};

export const createVehicle = async (vehicle) => {
  const { data } = await api.post('/vehicles', vehicle);
  return data;
};

export const updateVehicle = async (id, vehicle) => {
  const { data } = await api.put('/vehicles/' + id, vehicle);
  return data;
};

export const deleteVehicle = async (id) => {
  const { data } = await api.delete('/vehicles/' + id);
  return data;
};