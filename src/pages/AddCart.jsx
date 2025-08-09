import React, { useContext } from 'react';
import { ShopContext } from '../context/ShopContext';
import { Button } from 'react-bootstrap';

const Cart = () => {
  const { cartItems, removeFromCart } = useContext(ShopContext);

  return (
    <div>
      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        cartItems.map((item) => (
          <div key={item.id}>
            <h4>{item.name}</h4>
            <Button onClick={() => removeFromCart(item.id)}>Remove</Button>
          </div>
        ))
      )}
    </div>
  );
};

export default Cart;