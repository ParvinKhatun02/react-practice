import React, { useState, useEffect } from "react";

import ResCard from "./ResCard";
import Shimmer from "./Shimmer";

const Body = () => {
  const [ListOfRestaurant, setListOfRestaurant] = useState([]);
  const[FilteredRestauarant, setFilteredRestaurant]=useState([]);
  const [searchText, setSearchText] = useState("");
  useEffect(() => {
    fetchData();
  }, []);
  const fetchData = async () => {
    const response = await fetch(
      "https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.5726&lng=88.3639&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING",
    );

    const jsonData = await response.json();

    const restaurants =
      jsonData?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle
        ?.restaurants;
    console.log(jsonData.data.cards);

    setListOfRestaurant(restaurants);
    setFilteredRestaurant(restaurants);
  };
  if (ListOfRestaurant.length===0) {
    return <Shimmer/>
  }
  return (
    <div className="body">
    <div className="search-container">
      <input className="search-box" type="text" value={searchText} onChange={(e)=>{
        setSearchText(e.target.value)
      }
      }/>
        <button onClick={()=>{
          const filteredList=ListOfRestaurant.filter((res)=>
            res.info.name.toLowerCase().includes(searchText.toLowerCase())
          )
          setFilteredRestaurant(filteredList);
        }}>Search</button>
      
    </div>
      <div className="filter">
        <button
          className="btn"
          onClick={() => {
            const filtered = ListOfRestaurant.filter(
              (res) => res.info.avgRating > 4.5,
            );
            console.log(filtered);
            setFilteredRestaurant(filtered);
          }}
        >
          Top rated Restaurant
        </button>
      </div>
      <div className="res-container">
        {FilteredRestauarant.map((restaurant) => (
          <ResCard key={restaurant.info.id} resData={restaurant} />
        ))}
      </div>
    </div>
  );
};

export default Body;
