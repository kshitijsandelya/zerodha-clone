import React, { useState } from "react";
import axios from "axios";
import "../signup.css";

const Signup = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        number: "",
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
            const res = await axios.post("http://localhost:3002/api/auth/register", formData);
            setMessage(res.data.message);
        } catch (err) {
            console.error("Signup error:", err);
            setMessage("Signup failed - server error");
        }
    };

    return (
        <div>
            <div className="signup-container">
                <div className="signup-box">
                    <h2>Create Zerodha Account</h2>
                    <form onSubmit={handleSubmit} className="signup-form">
                        <input name="name" placeholder="Full Name" onChange={handleChange} required />
                        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
                        <input name="number" placeholder="Phone Number" onChange={handleChange} required />
                        <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
                        <button type="submit">Sign Up</button>
                    </form>
                    <p className="message">{message}</p>
                </div>
            </div>
            <p>{message}</p>
        </div>
    );
};

export default Signup;
