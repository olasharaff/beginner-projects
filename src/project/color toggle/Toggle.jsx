import React, { useState } from "react";
import "./style.css";


function Toggle() {
  const [backgroundColor, setBackgroundColor] = useState("white");
  const [textColor, setTextColor] = useState("#1b1b1b");
  const [buttonStyle, setButtonStyle] = useState("white");
  
  const handleChange = () => {
    setBackgroundColor(backgroundColor == "white" ? "#1b1b1b" : "white");
    setTextColor(textColor == "#1b1b1b" ? "#ffa31a" : "#1b1b1b");
    setButtonStyle(buttonStyle == "white" ? "#1b1b1b" : "white");
  }
  return <div style={{backgroundColor, color: textColor, }}>
    <button style={{buttonStyle, color: textColor, border: `2px solid ${textColor}`}} onClick={handleChange}>
        {backgroundColor == "#1b1b1b" ? "white theme" : "black theme"}
    </button>
    <section className="content">
    <h1>Welcome Home</h1>
    </section>
  </div>;
}

export default Toggle;
