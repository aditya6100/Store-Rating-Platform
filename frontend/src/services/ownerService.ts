import axios from 'axios';

const API_URL = '/api/v1/stores/me/dashboard';

interface UserRating {
    id: string;
    name: string;
    email: string;
    rating: number;
    comment: string | null;
    ratedAt: string;
}

export interface OwnerDashboardData {
    storeId: string;
    storeName: string;
    averageRating: number;
    usersWhoRated: UserRating[];
}

const getOwnerDashboard = async (): Promise<OwnerDashboardData[]> => {
  const response = await axios.get<OwnerDashboardData[]>(API_URL);
  return response.data;
};

const ownerService = {
  getOwnerDashboard,
};

export default ownerService;
