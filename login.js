import React, { useState } from 'react';
import './login.css';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const loginuser = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post("http://localhost:5000/login", { email, password });

            if (res.data.status === 'ok') {
                alert("Login successful");
                navigate('/');  
            } else {
                alert(res.data.error || "Login failed");
            }
        } catch (err) {
            console.error("Login error:", err);
            alert("Network error: " + err.message);
        }
    };

    return (
        <div className="formcontainer">
            <div id="box">
                <form onSubmit={loginuser}>
                    <h1>LOGIN</h1>
                    <input
                        type="email"
                        className="custom-input"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <input
                        type="password"
                        className="custom-input"
                        placeholder="Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                    <button type="submit">Login</button>
                </form>
            </div>
        </div>
    );
}

export default Login;
