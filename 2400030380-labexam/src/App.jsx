import React from "react";
import Welcome from "./Welcome";
import "./App.css";

function App() {
  const students = ["Deepak", "Aisha", "Ravi", "Meena"];

  return (
    <div className="app">
      <h1>Student Dashboard</h1>
      {students.map((name, index) => (
        <Welcome key={index} name={name} />
      ))}
    </div>
  );
}

export default App;

