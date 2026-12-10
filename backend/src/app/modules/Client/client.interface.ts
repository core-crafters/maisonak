import { Types } from 'mongoose';

export interface GuardSearchQuery {
  search?: string;
  guardCategory?: string;
  experienceRange?: string;
  gender?: 'male' | 'female';
  minPrice?: number;
  maxPrice?: number;
  priceSort?: 'low' | 'high';
  isUserActive?: string;
  rating?: number;
  page?: number;
  limit?: number;
}