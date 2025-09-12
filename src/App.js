import React from "react";
import "./App.css";

function App() {
  // Hàm greet
  function greet(name = "Khách") {
    return `Xin chào, ${name}`;
  }

  // Hàm multiply
  function multiply(a, b = 2) {
    return a * b;
  }

  // Hàm calculateArea
  function calculateArea(width, height = width) {
    return width * height;
  }

  return (
    <div className="App" style={{ padding: "20px" }}>
      <h1>Kết quả</h1>

      <h2>Hàm greet</h2>
      <p>{greet()}</p>
      <p>{greet("Khoa")}</p>

      <h2>Hàm multiply</h2>
      <p>multiply(3) = {multiply(3)}</p>
      <p>multiply(3, 4) = {multiply(3, 4)}</p>

      <h2>Hàm calculateArea</h2>
      <p>calculateArea(5) = {calculateArea(5)}</p>
      <p>calculateArea(5, 10) = {calculateArea(5, 10)}</p>
    </div>
  );
}

export default App;
