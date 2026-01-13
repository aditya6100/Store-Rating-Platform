import axios from 'axios';

const API_URL = '/api/v1/users';

// This is a simplified User interface. The backend UserDto has more fields.
export interface User {
    id: string;
    name: string;
    email: string;
    address: string;
    role: string;
}

const getUsers = async (params: any): Promise<{rows: User[], rowCount: number}> => {
  // The backend returns the users directly, but for MUI's DataGrid,
  // it's better to have an object with rows and rowCount for server-side pagination.
  // We'll simulate rowCount for now. A real implementation would need a separate count endpoint.
  const response = await axios.get<User[]>(API_URL, { params });
  return {
    rows: response.data,
    rowCount: response.headers['x-total-count'] || response.data.length, // Fallback for when header is not present
  };
};

const createUser = async (userData: Partial<User>) => {
    const response = await axios.post(API_URL, userData);
    return response.data;
}

const updateOwnPassword = async (newPassword: string) => {
    const response = await axios.patch(`${API_URL}/me/password`, { newPassword });
    return response.data;
}

const userService = {
  getUsers,
  createUser,
  updateOwnPassword,
};

export default userService;
