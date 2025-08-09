import React, { createContext, useState } from 'react';

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "iPhone 15",
      description: "Latest Apple iPhone with A16 Bionic chip",
      image: "/images/iphone15.jpg",
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      description: "New Galaxy phone with amazing camera",
      image: "/images/samsungS24.jpg",
    },
    {
      id: 3,
      name: "OnePlus 12",
      description: "Fast and smooth OnePlus phone",
      image: "/images/oneplus12.jpg",
    },
    {
      id: 4,
      name: "Oppo Find X8 Pro 5G",
      description: "Powerful camera and powerful AI future",
      image: "/images/Oppo find x8.jpg",
    },
    {
      id: 5,
      name: "Vivo X Fold5 5G",
      description: "Premium foldable smartphone with a large",
      image: "/images/Vivo X Fold5 5G.jpg",
    },
    {
      id: 6,
      name: "Motorola razr 60 Ultra",
      description: "6.96-inch main LTPO AMOLED display",
      image: "/images/Motorola razr 60 Ultra.jpg",
    },
    {
      id: 7,
      name: "Xiaomi 15 Ultra",
      description: "top-tier performance with the Snapdragon 8 Elite processor",
      image: "/images/xiaomi 15 ultra.jpg",
    },
    {
      id: 8,
      name: "iQOO 13 5G",
      description: "flagship smartphone featuring a Snapdragon 8 Elite processor",
      image: "/images/iQOO 13 5G.jpg",
    },
    {
      id: 9,
      name: "ASUS ROG Phone 9 Pro ",
      description: "6.78-inch AMOLED display, Snapdragon Elite processo",
      image: "/images/ASUS ROG Phone 9 Pro.jpg",
    },
    
  ]);
  

  const addProduct = (newproduct) => {
    const id = products.length + 1;
    setProducts([...products, { ...newproduct, id}]);
  };

  const addToCart = (product) => {
    const alreadyInCart = cartItems.find((item) => item.id === product.id);
    if (!alreadyInCart) {
    setCartItems([...cartItems, product]);
    }
  };

  const removeFromCart = (productId) => {
  setCartItems(cartItems.filter(item => item.id !== productId));
};

  return (
    <ShopContext.Provider value={{ products, addProduct, addToCart, cartItems, removeFromCart}}>
      {children}
    </ShopContext.Provider>
  );
};

export default ShopProvider;