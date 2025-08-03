// src/api/isoStandards.ts
import axios from 'axios';
import { IsoStandard } from '../types/types';

const API_URL = 'http://localhost:3001/iso-standards';

export const fetchAllStandards = async (): Promise<IsoStandard[]> => {
  try {
    const response = await axios.get(API_URL);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch ISO standards');
  }
};

export const fetchStandardById = async (id: string): Promise<IsoStandard> => {
  try {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  } catch (error) {
    throw new Error('Failed to fetch standard details');
  }
};