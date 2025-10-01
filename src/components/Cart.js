
const  Cart=(props)=>{
  if (props.cart.length===0) return null;

  const total = props.cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ marginTop: 40 }}>
      <h2>Your Cart</h2>
      {props.cart?.map(item => (
        <div key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
          <span>{item.title} - ${item.price}</span>
          <button onClick={() => props.removeFromCart(item.id)}>Remove</button>
        </div>
      ))}
      <h3>Total: ${total}</h3>
      <button onClick={() => setTimeout(() => alert("Checkout successful!"), 500)}>
        Checkout
      </button>
    </div>
  );
}

export default Cart;




// import React from 'react'

// const Cart = ({name, items}) => {
//   return (
//     <div>
//      <h1 className='bg-green'>{name}</h1>
//      <h2 className='bg-blue'>{items}</h2>
//     </div>
//   )
// }

// export default Cart
