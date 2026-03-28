import axios from 'axios';

export const scanURL = async (url) => {
  const res = await axios.post('/api/scan', { url });
  return res.data;
};

export const getHistory = async () => {
  const res = await axios.get('/api/history');
  return res.data;
};

export const getScanById = async (id) => {
  const res = await axios.get(`/api/scan/${id}`);
  return res.data;
};