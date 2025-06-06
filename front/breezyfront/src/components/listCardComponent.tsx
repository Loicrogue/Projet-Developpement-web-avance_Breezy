// @ts-expect-error react
import React, { useState } from "react";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "../components/cardComponent";
import DetailsModal from "../modals/detailsModal";
import type { Product } from "../types/product";

function ListCardComponent() {
  const { products } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const openModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  return (
    <div id="cardContainer">
      {products.map((product) => (
        <div key={product.id} className="card">
          <ProductCard product={product} />
          <button className='btnCard' onClick={() => openModal(product)}>Détails</button>
        </div>
      ))}

      {selectedProduct && (
        <DetailsModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          product={selectedProduct}
        />
      )}
    </div>
  );
}

export default ListCardComponent;
