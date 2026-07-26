/*
try to build a Restaurant Card similar to Swiggy.

Each card should show:

🍽️ Restaurant Image
🏪 Restaurant Name
⭐ Rating
⏱️ Delivery Time
🍕 Cuisine
💰 Cost for Two

Then add these conditions:

⭐ Top Rated if rating ≥ 4.5
⚡ Fast Delivery if delivery time < 30 mins
🟢 Pure Veg if veg: true
*/


const RestaurantCard=(props)=>{
const {image,name,rating,time,cuisine,price,veg}=props;
let topRating;
let fastDelivery;
let pureVeg;
if (rating>=4.5) {
  topRating="⭐ Top Rated"
}
if (time<30) {
  fastDelivery="⚡ Fast Delivery"
}
if (veg===true) {
  pureVeg="🟢 Pure Veg"
}
  return(
    <div className="res-card">
      <div className="res-image">
        <img src={image}/>
      </div>
      <div className="rescard-details">
        <h2>{name}</h2>
        <h3>{rating}{topRating}</h3>
        <h3>{time}{fastDelivery}</h3>
        <h4>{cuisine}</h4>
        <h4>{price}</h4>
        <h5>{pureVeg}</h5>
      </div>
    </div>
  )
}

 
export default RestaurantCard;


