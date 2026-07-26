import React from 'react'

const AmazonProduct=({image,name,price,rating})=>{
  let premiumProduct;
  let bestRating;
  if (rating>=4.5) {
    
    bestRating="⭐ Best Seller"
  };
  if(price>=3000){
     premiumProduct="🔥 Premium Product"
  };
  return(
    <div className="proCard">
      <div className="card-image">
        <img className="image" src={image}/>
      </div>
      <div className="card-details">
         <h2>{name}</h2>
         <h3>{price}{premiumProduct}</h3>
         <h3>{rating}{bestRating}</h3>
         </div>
    </div>
  )
}


export default AmazonProduct