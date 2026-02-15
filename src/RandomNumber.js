import React, { useState } from "react";

function RandomNumber() {
  const [number, setNumber] = useState(null);

  const generateNumber = () => {
    const random = Math.floor(Math.random() * 100) + 1; // 1–100
    setNumber(random);
  };

  return (
    <div className="container">
      <h1>Random Number Generator</h1>

      {/* Conditional Rendering */}
      {number === null ? (
        <p>No number generated yet</p>
      ) : (
        <h2>{number}</h2>
      )}

      <div className="buttons">
        <button onClick={generateNumber}>
          Generate Random Number
        </button>
      </div>
    </div>
  );
}

export default RandomNumber;
