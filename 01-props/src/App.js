import StudentCard from "./Component/StudentCard";
import studentData from "./Data/studentData";
import AmazonProduct from "./Component/AmazonProduct";
import { AmazonProductData } from "./Data/AmazonProductData";
import ProductCard from "./Component/ProductCard";
import { ProductData } from "./Data/ProductData";
import RestaurantCard from "./Component/RestaurantCard";
import { restaurantData } from "./Data/RestaurantData";

const App=()=>{
  return(
//     <StudentCard name={studentData.name} 
//     age={studentData.age}
//   course={studentData.course}
//   college={studentData.college}
// />
//  <div className="product-list">
//   {
//     AmazonProductData.map((product)=>(<AmazonProduct key={product.id} 
//     image={product.image}
//       name={product.name}
//       price={product.price}
//       rating={product.rating}
//     />))
//   }
// </div>
/* <div className="product-list">
  {
    ProductData.map((product)=>(<ProductCard key={product.id} 
    image={product.image}
      name={product.name}
      price={product.price}
      rating={product.rating}
    />))
  }
</div> */
<div className ="all-res">
      {restaurantData.map((restaurant)=>(<RestaurantCard key={restaurant.id}
        image={restaurant.image}
        name={restaurant.name}
        rating={restaurant.rating}
        time={restaurant.deliveryTime}
        cuisine={restaurant.cuisines}
        price={restaurant.costForTwo}
        veg={restaurant.veg}
      />))}
    </div>
  )
}


export default App;