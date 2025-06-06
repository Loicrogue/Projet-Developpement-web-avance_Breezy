// @ts-expect-error react
import React, { useState } from 'react';
import type { Product } from '../types/product';


type Props = {
    product: Product;
};

function CardComponent({ product }: Props) {    
    return (
        <div id={`card_${product.id}`} className='card'>
            <h2>{(product.title).length > 20 ? (product.title).substring(0,20)+'...' : product.title}</h2>

            <div className='containerDesc'>
                <p className='cardDesc'>{product.description}</p>
            </div>
        </div>
    );
}

export default CardComponent