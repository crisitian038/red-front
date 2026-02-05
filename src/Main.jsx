import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { AuthProvider } from "./Auth/AuthContext";
import "./assets/styles/global.css";


// Global error handler
window.addEventListener("error", (event) => {
  console.error("❌ Error global capturado:", event.error);
});

window.addEventListener("unhandledrejection", (event) => {
  console.error("❌ Promise rechazada no manejada:", event.reason);
});

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
