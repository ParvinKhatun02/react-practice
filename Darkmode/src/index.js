import React from "react";
import ReactDOM from "react-dom/client";
import { useState } from "react";
{
  // const DarkmodeApp = () => {
  //   const [isDarkmode, setIsDarkmode] = useState("white");
  //   const [light, setLight] = useState("Dark Mode");
  //   const [textColor, setTextColor] = useState("black");
  //   return (
  //     <div className="darkmode-container" style={{ backgroundColor: isDarkmode }}>
  //       <button
  //         onClick={() => {
  //           isDarkmode === "white"
  //             ? setIsDarkmode("black")
  //             : setIsDarkmode("white");
  //           light === "Dark Mode"
  //             ? setLight("Light Mode")
  //             : setLight("Dark Mode");
  //           textColor === "black" ? setTextColor("white") : setTextColor("black");
  //         }}
  //       >
  //         {light}
  //       </button>
  //       <div className="paragraph" style={{ color: textColor }}>
  //         <h2>Darkmode App</h2>
  //       </div>
  //     </div>
  //   );
  // };
}
const DarkmodeApp = () => {
  const [isDarkmode, setIsDarkmode] = useState(false);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [text, setText] = useState("");
  function solution() {
    setIsDarkmode(!isDarkmode);
  }
  function passwordToggle() {
    setShowPassword(!showPassword);
  }
  
  
  const backgroundColor = isDarkmode ? "black" : "white";
  const setColor = isDarkmode ? "white" : "black";
  const setButton = isDarkmode ? "Light Mode" : "Dark Mode";
  const btnName = showPassword ? "Hide" : "Show";
  const charCount= text.length;
  const wordCount= text.trim().split(" ").filter(word=>word !== "").length;
 


  return (
    <div className="darkmode-container" style={{ backgroundColor }}>
      <button onClick={solution}>{setButton}</button>
      <div className="paragraph" style={{ color: setColor }}>
        <h2>Darkmode App</h2>
      </div>
      <div className="password-input">
        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
          }}
        />
        <button onClick={passwordToggle}>{btnName}</button>
      </div>
      <div className="text-card" style={{color:setColor}}>
        <label>Leave your comments</label>
        <textarea
          id="feedback"
          name="feedback"
          rows={4}
          cols={50}
          onChange={(e) => {
            setText(e.target.value);
          }} style={{color:text.length>100 ? "red" : "black"}}
        ></textarea>
        <p >Character:{charCount}</p>
        <p >Word:{wordCount}</p>
      </div>
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<DarkmodeApp />);
