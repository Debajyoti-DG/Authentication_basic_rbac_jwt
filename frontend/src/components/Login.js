import React, { useState } from 'react';
import axios from 'axios';

const Login = ({ setToken }) => {
    const [formData, setFormData] = useState({ username: '', password: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/login', formData);
            localStorage.setItem('token', res.data.token);
            setToken(res.data.token);
            alert("Login Successful!");
        } catch (err) {
            alert("Invalid Credentials");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <h3>Login</h3>
            <input type="text" placeholder="Username" onChange={(e) => setFormData({...formData, username: e.target.value})} required />
            <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} required />
            <button type="submit">Login</button>
        </form>
    );
};

export default Login;