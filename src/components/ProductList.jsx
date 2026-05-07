import React from 'react';

const ProductList = ({ products, onToggle }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
      {products.map(product => (
        <div key={product.id} style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          padding: '10px',
          borderBottom: '1px solid #ebebeb'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
            <img src={product.image} alt={product.name} style={{ width: '50px', height: '50px', borderRadius: '4px', objectFit: 'cover' }} />
            <div>
              <div style={{ fontWeight: '600' }}>{product.name}</div>
              <div style={{ color: '#6d7175', fontSize: '14px' }}>{product.price}</div>
            </div>
          </div>
          <ui-button 
            variant={product.isFeatured ? "primary" : "secondary"} 
            onClick={() => onToggle(product.id)}
          >
            {product.isFeatured ? "Unfeature" : "Feature"}
          </ui-button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;