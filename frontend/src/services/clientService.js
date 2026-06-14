import api from './api';

export const getClients = async () => {
  const { data } = await api.get('/clients');
  return data;
};

export const getClientById = async (id) => {
  const { data } = await api.get('/clients/' + id);
  return data;
};

export const createClient = async (client) => {
  const { data } = await api.post('/clients', client);
  return data;
};

export const updateClient = async (id, client) => {
  const { data } = await api.put('/clients/' + id, client);
  return data;
};

export const deleteClient = async (id) => {
  const { data } = await api.delete('/clients/' + id);
  return data;
};