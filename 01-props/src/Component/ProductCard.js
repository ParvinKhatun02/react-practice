import React from 'react'

/*Create a ProductCard component that accepts these props:

image
name
price
rating

*/

const ProductCard=({image,name,price,rating})=>{
  return(
    <div className="proCard">
      <div className="card-image">
        <img className="image" src={image}/>
      </div>
      <div className="card-details">
         <h2>{name}</h2>
         <h3>{price}</h3>
         <h3>⭐{rating}</h3>
      </div>
    </div>
  )
}



export default ProductCard