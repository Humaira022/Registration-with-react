import "./login.css";

import { useState } from "react";

import { Link, useNavigate }
from "react-router-dom";

function Login(){

    const [email, setEmail] = useState("");

    const [password, setPassword] =
    useState("");

    const [message, setMessage] =
    useState("");

    const navigate = useNavigate();

    function login(){

        let savedUser =
        JSON.parse(localStorage.getItem("user"));

        if(savedUser == null){

            setMessage("No Account Found");

            return;
        }

        if(email === savedUser.email &&
           password === savedUser.password){

            localStorage.setItem(
                "loggedInUser",
                savedUser.name
            );

            navigate("/welcome");

        }else{

            setMessage("Invalid Credentials");
        }
    }

    return(

        <div className="container">

            <h1>Login</h1>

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

            <button onClick={login}>
                Login
            </button>

            <p className="message">
                {message}
            </p>

            <p>
                Don't have account?
                <Link to="/register">
                    Register
                </Link>
            </p>

        </div>
    );
}

export default Login;