import { getProducts } from '../api/productApi';

export async function fetchAllProducts() {
  const response = await getProducts();
  return response.data;
}