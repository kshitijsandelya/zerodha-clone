import React, { useState } from "react";
import axios from "axios";
import "../login.css";

const Login = () => {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });
    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setFormData(prev => ({
            ...prev,
            [e.target.name]: e.target.value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:3002/api/auth/login", formData);
            setMessage(res.data.message);
        } catch (err) {
            console.error("Login error:", err.response?.data || err.message);
            setMessage("Login failed - invalid credentials or server error");
        }
    };


    return (
        <div className="login-container">
            <div className="login-box">
                <h2>Login to Zerodha</h2>
                <form onSubmit={handleSubmit} className="login-form">
                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        onChange={handleChange}
                        required
                    />
                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        onChange={handleChange}
                        required
                    />
                    <button type="submit">Login</button>
                </form>
                <p className="message">{message}</p>
            </div>
        </div>
    );
};

export default Login;
