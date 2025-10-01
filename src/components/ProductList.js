const ProductList = (props) => {
  return (
    <div>
      <h2>Products</h2>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {props.products.length === 0 ? (
          <p>Loading products...</p>
        ) : (
          props.products?.map((rana) => (
            <div
              key={rana.id}
              style={{
                border: "1px solid #ccc",
                padding: "10px",
                width: "200px",
              }}
            >
              <img
                src={rana.image}
                alt={rana.title}
                style={{
                  width: "100px",
                  height: "100px",
                  objectFit: "contain",
                }}
              />
              <h4>{rana.title}</h4>
              <p>${rana.price}</p>
              <button className="color=blue" onClick={() => alert(rana.description)}>Details</button>
              <br></br>

              <button onClick={() => props.addToCart(rana)}>Add to Cart</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
export default ProductList;

// import React from 'react'

//  function ProductList() {
//   return (
//     <div>

//     </div>
//   )
// }

// export default ProductList;
