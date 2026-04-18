import React from 'react';
import ProductItem from './ProductItem';
import { products } from '../products';

const ProductList = () => {
  return (
    <div>
      <h2>Товары</h2>
      {products.map(product => (
        <ProductItem key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
