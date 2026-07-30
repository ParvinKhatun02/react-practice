import React from "react";
import ReactDOM from "react-dom/client"
import { useState } from "react";

const Body=()=>{
    // const [inputNumber, setInputNumber]=useState(0);
    const[count, setCount] = useState(0);
    return(
        <div className="counter-app">
          <div className="screen-counter">
              <input className="box" type="number" value={count} onChange={(e)=>
                setCount(Number(e.target.value))
              }/>
          </div>
          <div className="btn-counter">
            <button className="btn btn1" onClick={()=>setCount(count+1)}>+</button>
            <button className="btn btn2" onClick={()=>setCount(count-1)}>-</button>
            <button className="btn" onClick={()=>setCount(0)}>Reset</button>
          </div>
        </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Body/>)