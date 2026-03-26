import React from 'react';

function ProductCard({image,name,price}) {

    return (
        <div style={{padding: '10px'}}>
            <img src={image} alt={name} />
            <p>{name}</p>
            <button>{price} +</button>
        </div>
    );
}
export default ProductCard;