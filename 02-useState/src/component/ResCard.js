import React from "react";

const ResCard=(props)=>{
   const {resData}=props
   const {image,name,cuisines,rating,deliveryTime,costForTwo}=resData
  return(
    <div className="res-card">
        <div className="res-image">
          <img className="image" src={image}></img>
        </div>
        <div className="res-details">
          <h3>{name}</h3>
          <h4>{cuisines.join(",")}</h4>
          <h4>{rating}star</h4>
          <h4>{deliveryTime}</h4>
          <h4>{costForTwo}</h4>
        </div>
    </div>
  )
}

export default ResCard;