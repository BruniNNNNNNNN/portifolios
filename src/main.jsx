// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles/global.css"; // Usa seu novo arquivo de CSS global

// Remove a linha do bootstrap e do index.css, já que você está usando CSS Modules
// e os estilos globais foram movidos para a pasta styles.
// import "bootstrap/dist/css/bootstrap.min.css"; 
// import "./index.css"; 

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);