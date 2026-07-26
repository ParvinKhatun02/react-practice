import React, { useState } from "react";
import { resList } from "./utilitis/Data";
import ResCard from "./ResCard";


const Body = () => {
const [ListOfRestaurant, setListOfRestaurant]=useState(resList)

  return (
    <div className="body">
      <div className="filter">
        <button className="btn"
         onClick={()=>{
            const filtered=ListOfRestaurant.filter(
                (res)=> res.rating > 4.5
            );
            console.log(filtered);
            setListOfRestaurant(filtered);
        }}>
          Top rated Restaurant
        </button>
      </div>
      <div className="res-container">
        {ListOfRestaurant.map((restaurant) => (
          <ResCard key={restaurant.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
