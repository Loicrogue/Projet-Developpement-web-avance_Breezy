import type { Product } from '../types/product';
import client from '../utils/client';

export const getProducts = () => client.get<Product[]>('/products');
//export const getUserById = (id: string) => client.get(`/users/${id}`);
//export const createUser = (data: any) => client.post('/users', data);