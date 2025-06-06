
// @ts-expect-error react
import React from "react";

function Cart() {
    return (
      <div className="p-4">
        <h1 className="text-3xl font-bold mb-4">Votre Panier</h1>
        <p className="text-lg">Vous n&apos;avez encore ajouté aucun produit à votre panier.</p>
      </div>
    );
}

export default Cart;
