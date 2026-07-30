import React from 'react'
import ReactDOM from "react-dom/client"
import { useState } from 'react'
 

const ColorChangerApp = () => {
 const [color, setColor]=useState("white");
 
function getRandomColor() {
  let val1 = Math.ceil(0+Math.random()*255);
  let val2 = Math.ceil(0+Math.random()*255);
let val3 = Math.ceil(0+Math.random()*255);
return `rgb(${val1}, ${val2}, ${val3})`
 }
  return (
    <div className='color-changing' style={{backgroundColor:color}}>
      <h2>Color Changer</h2>
     
      <div  className='btn-list'>
      <button onClick={()=>{setColor("red")}}>Red</button>
      <button onClick={()=>{setColor("yellow")}}>Yellow</button>
      <button onClick={()=>{setColor("blue")}}>Blue</button>
      <button onClick={()=>{setColor("green")}}>Green</button>
      <button onClick={()=>{setColor(getRandomColor())}}>Random Color</button>
      <button onClick={()=>{setColor("white")}}>Reset</button>
      </div>
     </div>
  )
}

const root=ReactDOM.createRoot(document.getElementById("root"));
root.render(<ColorChangerApp/>)
