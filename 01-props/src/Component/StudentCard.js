import React from "react";


const StudentCard = ({ name,age,course,college}) => {
  
  return (
    <div className="card">
      <h2>{name}</h2>
      <h3>{age}</h3>
      <h3>{course}</h3>
      <h3>{college}</h3>
    </div>
  );
};




export default StudentCard