import React from 'react';
import PointOfCatalog from './PointOfCatalog.jsx';
function Catalog() {
    return (
        <div style={{width: '20%',
            marginLeft: '10px',
        }}>
            <div style={{
                backgroundColor: '#B1474E',
                height: '60px',
                borderTopLeftRadius: '35px',
                borderTopRightRadius: '35px',
                textAlign: 'center', 
                alignItems: 'center', 
                justifyContent: 'center',
                display: 'flex'
                }}>
                <h1 style={{
                    color: 'white',
                    fontSize: '35px',
                    }}>
                    Каталог
                </h1>
            </div>
            
            <div style={{
                height: '800px',
                backgroundColor: '#FFFFFF',
                borderBottomLeftRadius: '35px',
                borderBottomRightRadius: '35px'
            }}>
                <PointOfCatalog image="/templates/products/image1.png" name="Some Products" />
            </div>

            
        </div>
    );
}
export default Catalog;