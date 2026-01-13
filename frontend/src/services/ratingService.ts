import axios from 'axios';

const API_URL = '/api/v1/ratings';

export interface Rating {
    id?: string;
    storeId: string;
    rating: number;
}

const createRating = async (ratingData: Rating) => {
    const response = await axios.post(API_URL, ratingData);
    return response.data;
}

const updateRating = async (id: string, ratingData: Partial<Rating>) => {
    const response = await axios.patch(`${API_URL}/${id}`, ratingData);
    return response.data;
}

const ratingService = {
  createRating,
  updateRating,
};

export default ratingService;
