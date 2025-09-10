import React from "react";
import './App.css';

function App() {
  const numbers = [10, 20, 30];
  const [first, second] = numbers;

  const student = { name: "Khoa", age: 20, major: "IT" };
  const { name, age, major } = student;

  const book = { title: "Detective Conan", author: "Aoyama Gōshō", year: 1994 };

  return (
      <div>
        <h1>Results</h1>
        <p>First number: {first}</p>
        <p>Second number: {second}</p>
        <p>Student Name: {name}</p>
        <p>Student Age: {age}</p>
        <p>Student Major: {major}</p>
        <h2>Book Details</h2>
        <p>Title: {book.title}</p>
        <p>Author: {book.author}</p>
        <p>Year: {book.year}</p>
      </div>
  );
}

export default App;
