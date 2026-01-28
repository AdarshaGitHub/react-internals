import React, { useEffect, useState } from "react";
import "./styles.css";

export default function App() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    setCount((prev) => prev + 1);
    console.log("Before Rendering: ", count);
  };

  useEffect(() => {
    console.log("useEffect after render: ", count);
  }, [count]);

  return (
    <div className="App">
      <h1>{count}</h1>
      {console.log("Rendered DOM", count)}
      <button onClick={handleClick}>Click</button>
    </div>
  );
}
