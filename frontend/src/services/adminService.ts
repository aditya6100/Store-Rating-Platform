import axios from 'axios';

const API_URL = '/api/v1/admin';

interface DashboardStats {
  totalUsers: number;
  totalStores: number;
  totalRatings: number;
}

const getDashboardStats = async (): Promise<DashboardStats> => {
  const response = await axios.get<DashboardStats>(`${API_URL}/stats`);
  return response.data;
};

const adminService = {
  getDashboardStats,
};

export default adminService;
