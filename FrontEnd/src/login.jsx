import React, {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import "./login.css";

function Login(){
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();     //useNavigate is a hook that gives you a navigate function.

    const handleSubmit = async e => {           //e is the event object that React passes into handler when the form is submitted.
        e.preventDefault();
        setError();
        setLoading(true);

        const userData = {email, password};

        try{
            const res = await fetch("http://localhost:3000/auth/login", {    //It sends an HTTP POST request to the server at http://localhost:3000/auth/login.
                method: "POST", headers: {"Content-Type": "application/json"},  //Content-Type is an HTTP header that describes the type of data being sent in the request body.
                body: JSON.stringify(userData),});                             //application/json: The body of this request is JSON data
/*
fetch(url, options) returns a Promise that resolves to a Response object.
That Response object represents the HTTP response from the server
What’s inside the Response object
Some useful properties:
res.ok → true if status is 200–299, otherwise false.
res.status → the numeric status code (e.g., 200, 400, 401).
res.headers → the response headers.
res.json() → a method that parses the response body as JSON and returns another Promise.
res.text() → gets the body as plain text.
res.blob() → gets the body as a binary blob (useful for files).
*/
            const data = await res.json();      //res.json() returns promise. so, use await

            if(res.ok){
                localStorage.setItem("token", data.token);
                navigate("/products");
            }
            else{
                setError(data.message || "Login failed");
            }
        }
        catch (err){
                console.error(err);
                setError("Server error. ")
            }
        finally{
            setLoading(false);           //usually runs finally; in specefic cases, try and catch runs
        }
    }

    return(
        <div className = "login-page">
            <div className = "picture"></div>
            <div className = "loghead">
                <h1>Login</h1>
            </div>
            <div className = "picpad">
                <form className = "login-form" onSubmit={handleSubmit}>        {/*react automatically passes e */}
                    <input type = "email" placeholder = "Email" required onChange={(e) => setEmail(e.target.value)}/>         {/*usually write jsx expressions in {}*/}
                    <input type = "password" placeholder = "Password" required onChange={(e) => setPassword(e.target.value)}/>    {/*e.target refers to the element that fired the event. In this case, it’s <input>. value is current value of <input>*/}

                    {error && <p className = "error"> {error}</p>}        {/*means if error happens then do this*/}

                    <button type = "submit" disabled = {loading}>
                        {loading? "Redirecting..." : "Login"} </button>

                </form>
                <p>
                    Don't have an account? <Link to = "/register"> Register here</Link>
                </p>
            </div>
        </div>
    );
}

export default Login;