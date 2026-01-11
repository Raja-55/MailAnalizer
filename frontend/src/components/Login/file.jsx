import React, { useState } from "react";

function TwoButtons() {
  const [active, setActive] = useState("first"); // first is default

  return (
    <div>
      <button
        onClick={() => setActive("first")}
        style={{
          backgroundColor: active === "first" ? "blue" : "gray",
          color: "white",
          marginRight: "10px",
          padding: "10px"
        }}
      >
        First Button
      </button>

      <button
        onClick={() => setActive("second")}
        style={{
          backgroundColor: active === "second" ? "blue" : "gray",
          color: "white",
          padding: "10px"
        }}
      >
        Second Button
      </button>
    </div>
  );
}

export default TwoButtons;
