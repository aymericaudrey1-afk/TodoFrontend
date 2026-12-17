
import React, { useState } from "react";
import Login from "./pages/login";
import Register from "./pages/register";
import Dashboard from "./pages/dashboard";

function App() {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [page, setPage] = useState("login");

    if (token) {
        return <Dashboard />;
    }

    return (
        <div>
            {page === "login" ? (
                <Login onSwitch={() => setPage("register")} />
            ) : (
                <Register onSwitch={() => setPage("login")} />
            )}
        </div>
    );
}

export default App;
