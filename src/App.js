import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import reactLogo from "./images/react-logo.jpg";

function App() {
  const userName = "Adithya";
  const externalImage = "https://wallpaperaccess.com/full/3949102.jpg";

  console.log("React app started");

  const headingStyle = {
    color: "#007bff",
    fontWeight: "bold",
    marginBottom: "20px",
  };

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div className="card shadow-lg p-4" style={{ width: "24rem" }}>
        <h2 className="text-center mb-3" style={headingStyle}>
          Welcome to React Learning, {userName}
        </h2>

        <img src={reactLogo} alt="React Logo" className="img-fluid mx-auto d-block mb-3" style={{ width: "200px" }}/>

        <img src={externalImage} alt="External React Logo" className="img-fluid mx-auto d-block mb-3"/>

        <p className="text-center text-muted">
          This is your first card with images and styles!
        </p>
      </div>
    </div>
  );
}

export default App;
