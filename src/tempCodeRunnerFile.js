// import React, { useEffect, useState } from "react";
// import ProductList from "./components/ProductList";
// import Cart from "./components/Cart";

// function App() {
//   const [products, setProducts] = useState([]);
//   const [cart, setCart] = useState([]);

//   useEffect(() => {
//     fetch("https://fakestoreapi.com/products")
//       .then(res => res.json())
//       .then(data => setProducts(data))
//       .catch(err => console.error("Error fetching products:", err));
//   }, []);

//  const addToCart=(product)=>{
//   setCart([...cart,product]);
//  };

//   const removeFromCart = (id) => {
//     setCart(cart.filter(item => item.id !== id));
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Shopping Cart</h1>
//       <ProductList products={products} addToCart={addToCart} />
//       <Cart cart={cart} removeFromCart={() => removeFromCart} />
//     </div>
//   );
// }

// export default App;

import React from 'react'
import Cart from './components/Cart'

const App = () => {
  return (
    <>
      <Cart name="abdullah"/>
    
    </>
  )
}

export default App
