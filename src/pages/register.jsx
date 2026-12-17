
import React, { useState } from "react";
import { registerUser } from "../services/api";
import "./Login.css";

function Register({ onSwitch }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setMessage("");

        try {
            await registerUser(name, email, password);
            setMessage("Compte créé avec succès ! Connecte-toi.");
            setTimeout(() => onSwitch(), 1500);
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
                <h1>Create Account</h1>
                <p className="subtitle">
                    Let's get your work organized.
                </p>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />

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

                    <button type="submit">Sign Up</button>
                </form>

                {error && <p className="error">{error}</p>}
                {message && <p className="success">{message}</p>}

                <p className="switch-auth">
                    Already have an account?
                    <span onClick={onSwitch}> Log In</span>
                </p>
            </div>
        </div>
    );
}

export default Register;
