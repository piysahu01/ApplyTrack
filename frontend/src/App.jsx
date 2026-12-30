
import { useState } from "react";
import "./App.css";

import Login from "./pages/login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    const token = localStorage.getItem("token");

    return token ? "dashboard" : "login";
  });

  return (
    <div>
      {currentPage === "login" && (
        <Login
          onSwitch={() => setCurrentPage("register")}
          onLogin={() => setCurrentPage("dashboard")}
        />
      )}

      {currentPage === "register" && (
        <Register
          onSwitch={() => setCurrentPage("login")}
        />
      )}

      {currentPage === "dashboard" && (
        <Dashboard
          onLogout={() => setCurrentPage("login")}
        />
      )}
    </div>
  );
}

export default App;
