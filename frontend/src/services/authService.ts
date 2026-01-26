import axios from 'axios';
import type { CreateUserDto, LoginDto } from '../types/auth';

const API_URL = '/api/v1/auth';

// Define the shape of the login response
interface LoginResponse {
  accessToken: string;
  refreshToken: string;
}

const register = (userData: CreateUserDto) => {
  // The backend expects the role to be part of the DTO for admin creation,
  // but for public registration, the backend should assign NORMAL_USER by default.
  // We can omit the role here for normal user registration.
  const { role, ...registerData } = userData;
  return axios.post(`${API_URL}/register`, registerData);
};

const login = async (userData: LoginDto): Promise<LoginResponse> => {
  const response = await axios.post<LoginResponse>(`${API_URL}/login`, userData);
  return response.data;
};

const authService = {
  register,
  login,
};

export default authService;
