import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';

const Header = () => {
  const { totalItems ,cartItems } = useContext(CartContext);
  

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '16px',
      backgroundColor: '#f8f9fa',
      borderBottom: '1px solid #dee2e6'
    }}>
      <h1>Мой интернет-магазин</h1>
      <div>В корзине: {totalItems} товаров</div>
    </header>
  );
};

export default Header;
