import React from 'react';
import ProductCard from './ProductCard';
function Main() {
    return (
        <div style={{ width: '80%' }}>
            <h1 align="center">реклама</h1>
            <div style={{maxWidth: '100%', display: 'flex', overflowX: 'scroll'}}>
                <ProductCard image="templates/products/image1.png" name="хуйня" price={100}/>
                <ProductCard image="templates/products/image2.png" name="параша" price={200}/>
                <ProductCard image="templates/products/image3.png" name="член" price={300}/>
                <ProductCard image="templates/products/image1.png" name="хуйня" price={100}/>
                <ProductCard image="templates/products/image2.png" name="параша" price={200}/>
                <ProductCard image="templates/products/image3.png" name="член" price={300}/>
                <ProductCard image="templates/products/image1.png" name="хуйня" price={100}/>
                <ProductCard image="templates/products/image2.png" name="параша" price={200}/>
                <ProductCard image="templates/products/image3.png" name="член" price={300}/>
            </div>
        </div>
    );
}
export default Main;