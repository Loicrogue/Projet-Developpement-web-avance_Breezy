import { useEffect, useState } from 'react';
import { fetchAllProducts } from '../services/productService';
import type { Product } from '../types/product';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetchAllProducts()
      .then(setProducts)
  }, []);

  return { products };
}