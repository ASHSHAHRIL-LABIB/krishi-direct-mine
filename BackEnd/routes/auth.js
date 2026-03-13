const express = require("express");
const router = express.Router();

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const db = require("../db");

router.post("/register", async (req, res) =>{
    const {name, email, password, role_id} = req.body;      //object destructuring; {} are part of object destructuring syntax in JavaScript.
                                                            //name, email, password, role_id) must match the property names inside req.body
    if(!name||!email||!password||!role_id){
        return res.status(400).json({message: "All fields required"});  
    }

    try{
        db.query(
            "SELECT users_id FROM users WHERE email = ?", [email],
            async (err, result) => {
                if (err) return res.status(500).json(err);     // equivalent to: res.status(400); res.json({ message: "Bad Request" });
                if(result.length > 0){
                    return res.status(409).json({message: "User already exists"});      //{} creates an object; Unlike {name, email, password, role_id}; they serve different purpose;
                }                           //message is not fixed or special. It’s just a property name (a key) in the object you’re creating. You can use anything else. The pop‑up is created by the client tool you’re using to test the API
                
                const hashedPassword = await bcrypt.hash(password, 10);      //Hashing a password is computationally heavy; Instead of blocking the entire server while it works, bcrypt returns a Promise.
                                                                            //const hashedPassword = bcrypt.hash(password, 10);
                                                                            //would give you a Promise object, not the actual hashed string.
/*
A Promise is a special JavaScript object that represents the eventual result of an asynchronous operation.
It’s like an IOU: “I don’t have the value yet, but I promise I’ll give it to you later — either success or failure.”
A Promise can be in one of three states:

Pending → still working, result not ready yet.
Fulfilled → operation succeeded, you get the result.
Rejected → operation failed, you get an error.
*/

                db.query(
                    "INSERT INTO users (name, email, password, role_id) VALUES (?, ?, ?, ?)",
                    [name, email, hashedPassword, role_id],
                    (err2) => {
                        if (err2) return res.status(500).json(err2);
                        res.json({message: "User registered successfully"});   //you can write res.json("something") but it has its cons
                    }
                );
            }
        );
    } catch (e){
        res.status(500).json(e);
    }
});



router.post("/login", (req, res) =>{
    const {email, password} = req.body;
    if(!email || !password){
        return res.status(400).json({message: "All fields required"});
    }

    db.query(
        "SELECT * FROM users WHERE email = ?",
        [email],
        async(err, result) => {
            if (err) return res.status(500).json(err);
            if(result.length === 0){
                return res.status(401).json({message: "Invalid credentials"});
            }
            const user = result[0];          //first row of matched email
            const isMatch = await bcrypt.compare(password, user.password);
            if(!isMatch){
                return res.status(401).json({message: "Invalid credentials"});
            }
            const token = jwt.sign(
                {id: user.users_id, email: user.email, role: user.role_id},
                "my_secret_key",
                {expiresIn: "1h"}        //If you put something like { labib: "hello" }, the library will ignore it because it doesn’t know what labib means.
            );
            res.json({
                message: "Login successful",
                token
            });
        }
    )
});


module.exports = router;

//You export router so your route definitions can be imported and mounted in the main Express app. 