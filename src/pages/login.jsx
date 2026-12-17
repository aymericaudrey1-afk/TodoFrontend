
import React, { useState } from "react";
import { loginUser } from "../services/api";
import "./Login.css";

function Login({ onSwitch }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        try {
            const data = await loginUser(email, password);
            localStorage.setItem("token", data.token);
            setMessage("Connexion réussie !");
            window.location.reload();
        } catch (err) {
            setError(err.message);
        }
    };

    return (
        <div className="auth-page">
            <div className="cube cube-one"></div>
            <div className="cube cube-two"></div>
            <div className="cube cube-three"></div>
            <div className="cube cube-four"></div>
            <div className="cube cube-five"></div>

            <div className="auth-card">
                <h1>Welcome Back!</h1>
                <p className="subtitle">
                    Let's get work on track.
                </p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <input
                        type="password"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Log In</button>
                </form>

                {error && <p className="error">{error}</p>}
                {message && <p className="success">{message}</p>}

                <p className="switch-auth">
                    Don't have an account?
                    <span onClick={onSwitch}> Sign Up</span>
                </p>
            </div>
        </div>
    );
}

export default Login;
