import React,{ useState } from 'react'
import axios from 'axios'
import { useNavigate } from "react-router-dom";


function Register() {
    const navigate = useNavigate();
    const [user,setUser] = useState({
        name:"",
        email:"",
        password:""
    });

    const handleChange = (e) => {
        setUser({...user,[e.target.name]:e.target.value})
    };

    const handleSubmit = async () => {
        try {
            const res = await axios.post("http://localhost:5000/api/auth/register", user);
            alert("User registered successfully");
            navigate("/login");
            console.log(res.data);
        } catch (error) {
            console.error(error);
            alert("Registration failed");
        }
    };

    return (
        <div className="auth-container">
            <div className="auth-card">
                <h1>Register</h1>

                <div className="form-field">
                    <input type="text" placeholder='Name' name="name" onChange={handleChange} />
                </div>

                <div className="form-field">
                    <input type="email" placeholder='Email' name="email" onChange={handleChange} />
                </div>

                <div className="form-field">
                    <input type="password" placeholder='Password' name="password" onChange={handleChange} />
                </div>

                <button className="btn" onClick= {handleSubmit}>Register</button>
            </div>
        </div>
    )
};

export default Register