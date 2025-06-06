import React from "react";
import type { Product } from "../types/product";


type ModalProps = {
    isOpen: boolean;
    onClose: () => void;
    product: Product;
};

function detailsModal({isOpen, onClose, product }: ModalProps) {
    if (!isOpen) return null;

    return (
        <div className="modal-backdrop">
            <div className="modal-content">
                <h1>Détails</h1>
                <div>
                    <h1>{product.title}</h1>
                    <div id="buttons">
                        <button onClick={onClose}>fermer</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default detailsModal