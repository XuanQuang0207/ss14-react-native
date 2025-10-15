import axios from 'axios';

const api = axios.create({
  baseURL: 'https://nest-api-public.ixe-agent.io.vn/api/v1',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;