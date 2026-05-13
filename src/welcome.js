import "./welcome.css";

import { useNavigate }
from "react-router-dom";

function Welcome(){

    const navigate = useNavigate();

    let userName =
    localStorage.getItem("loggedInUser");

    function logout(){

        navigate("/");
    }

    function deleteAccount(){

        localStorage.removeItem("user");

        localStorage.removeItem(
            "loggedInUser"
        );

        alert("Account Deleted");

        navigate("/register");
    }

    return(

        <div className="container">

            <h1>
                Welcome, {userName}!
            </h1>

            <button onClick={logout}>
                Logout
            </button>

            <button
            className="delete-btn"
            onClick={deleteAccount}>
                Delete
            </button>

        </div>
    );
}

export default Welcome;