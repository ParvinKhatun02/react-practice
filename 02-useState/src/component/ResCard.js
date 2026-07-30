import React from "react";

const ResCard=(props)=>{
   const {resData}=props
   const {cloudinaryImageId,name,cuisines,avgRating,deliveryTime,costForTwo,id}=resData.info;
   
console.log(resData.info);
  return(
    <div className="res-card">
        <div className="res-image">
          <img className="image" src={"https://media-assets.swiggy.com/swiggy/image/upload/"+cloudinaryImageId}></img>
        </div>
        <div className="res-details">
          <h3>{name}</h3>
          <h4>{cuisines.join(",")}</h4>
          <h4>{avgRating}star</h4>
          <h4>{deliveryTime}</h4>
          <h4>{costForTwo}</h4>
        </div>
    </div>
  )
}

export default ResCard;