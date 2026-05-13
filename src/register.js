import "./register.css";

import { useState } from "react";

import { Link, useNavigate }
from "react-router-dom";

function Register(){

    const [name, setName] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] =
    useState("");

    const navigate = useNavigate();

    function register(){

        let user = {

            name: name,
            email: email,
            password: password
        };

        localStorage.setItem(
            "user",
            JSON.stringify(user)
        );

        alert("Registration Successful");

        navigate("/");
    }

    return(

        <div className="container">

            <h1>Register</h1>

            <input
            type="text"
            placeholder="Enter Name"
            onChange={(e)=>
            setName(e.target.value)}
            />

            <input
            type="email"
            placeholder="Enter Email"
            onChange={(e)=>
            setEmail(e.target.value)}
            />

            <input
            type="password"
            placeholder="Enter Password"
            onChange={(e)=>
            setPassword(e.target.value)}
            />

            <button onClick={register}>
                Register
            </button>

            <p>
                Already have account?
                <Link to="/">
                    Login
                </Link>
            </p>

        </div>
    );
}

export default Register;