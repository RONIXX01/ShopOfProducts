import React from 'react';

function PointOfCatalog({image,name}) {

    return (
        <button style={{
            
            border: '1px solid black',
            borderRadius: '5px',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            }}>
            <div style={{
                
                marginLeft: '10px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '30px',
                height: '30px'
                }}>
                <img style={{borderRadius: '5px', width: '40px', height: '40px'}}
                     src={image} alt={name} />
            </div>
            <p>{name}</p>
        </button>
    );
}
export default PointOfCatalog;