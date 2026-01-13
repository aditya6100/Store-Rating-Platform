import axios from 'axios';

const API_URL = '/api/v1/stores';

export interface Store {
    id: string;
    name: string;
    email: string;
    address: string;
    ownerId: string;
    overallRating: number;
    userSubmittedRating: number | null;
    userRatingId: string | null;
}

const getStores = async (params: any): Promise<{rows: Store[], rowCount: number}> => {
  const response = await axios.get<Store[]>(API_URL, { params });
  return {
    rows: response.data,
    rowCount: parseInt(response.headers['x-total-count'], 10) || response.data.length,
  };
};

const createStore = async (storeData: Partial<Store>) => {
    const response = await axios.post(API_URL, storeData);
    return response.data;
}


const storeService = {
  getStores,
  createStore
};

export default storeService;
