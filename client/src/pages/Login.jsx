import React,{ useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";

function Login() {
    const navigate = useNavigate();
    const [data,setData] = useState({
        email:"",
        password:""
    });

    const handleChange = (e) => {
        setData({...data,[e.target.name]:e.target.value})
    };

    const handleSubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/auth/login",data)
            localStorage.setItem(
                "token",
                res.data.token
            );
            navigate("/profile");
        } catch (error) {
            console.error(error);
            alert("Login failed")
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Login</h1>

                <div className="form-field">
                    <input type="email" placeholder='Email' name="email" onChange={handleChange} />
                </div>

                <div className="form-field">
                    <input type="password" placeholder='Password' name="password" onChange={handleChange} />
                </div>

                <button className="btn" onClick= {handleSubmit}>Login</button>
            </div>
        </div>
    )
}

export default Login