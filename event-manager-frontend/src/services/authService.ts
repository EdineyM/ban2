import axios from 'axios';

const API_URL = 'http://localhost:8080/api/auth';

export const authService = {
  async login(email: string, password: string) {
    const response = await axios.post(`${API_URL}/login`, { email, password });
    return response.data;
  },

  async register(userData: {
    name: string;
    email: string;
    password: string;
    cpf: string;
    phone: string;
  }) {
    const response = await axios.post(`${API_URL}/register`, userData);
    return response.data;
  },
};
