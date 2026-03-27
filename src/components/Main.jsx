import React from 'react';
import ProductCard from './ProductCard';

function Main() {
    const products = [
    { id: 1, name: "хлеб", image: "templates/products/image1.png", price: 100, category: "bread" },
    { id: 2, name: "сыр", image: "templates/products/image2.png", price: 200, category: "cheese" },
    { id: 3, name: "пицца", image: "templates/products/image3.png", price: 300, category: "meat" },
    { id: 4, name: "хуевая пицца", image: "templates/products/image3.png", price: 50, category: "meat" },
];

    return (
        <div style={{ width: '80%' }}>
            <h1 align="center">реклама</h1>
            <div style={{ maxWidth: '100%', display: 'flex', overflowX: 'scroll' }}>
                
                {products.map((product) => (
                    <ProductCard
                      key={product.id}
                      image={product.image}
                      name={product.name}
                      price={product.price}
                    />
                ))}

            </div>
        </div>
    );
}

export default Main;