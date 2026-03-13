import React, {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import "./register.css";

function Register(){
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [roleId, setRoleId] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        const userData = {
            name, email, password, role_id: roleId
        };

        try{
            const res = await fetch("http://localhost:3000/auth/register", 
            {method: "POST", headers: {"Content-Type": "application/json"}, 
            body: JSON.stringify(userData),});

            const data = await res.json();

            if(res.ok){
                alert("Registration successful!");
                navigate("/login");
            }
            else{
                setError(data.message || "Registration failed");
            }
        }
        catch (err){
                console.error(err);
                setError("Server error. Try again later.");
            }
        finally{
            setLoading(false);
        }
    }

    return(
        <div className = "register-page">
            <div className = "picture"></div>
            <div className = "reghead">
                <h1>Register</h1>
            </div>
            <div className = "picpad">
                <form className = "register-form" onSubmit = {handleSubmit}>
                    <input type = "text" placeholder = "Name" value = {name} required onChange = {(e) => setName(e.target.value)}/>
                    <input type = "email" placeholder = "Email" value = {email} required onChange = {(e) => setEmail(e.target.value)}/>
                    <input type = "password" placeholder = "Password" required value = {password} onChange = {(e) => setPassword(e.target.value)}/>
                    <div className = "role-select">
                        <label>
                            <input type = "radio" name ="role" value = "1" required onChange = {(e) => setRoleId(Number(e.target.value))}/>
                            Farmer
                        </label>

                        <label>
                            <input type = "radio" name = "role" value = "2" onChange = {(e) => setRoleId(Number(e.target.value))}/>
                            Consumer
                        </label>
                    </div>

                    {error && <p className = "error">{error}</p>}

                    <button type = "submit" disabled = {loading}>
                        {loading? "Registering..." : "Register"} </button>
                </form>
                <p>
                    Already have an account? <Link to="/login">Login here</Link>
                </p>
            </div>
        </div>
    );
}

export default Register;