const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const authRole = require("../middleware/auth_role")
const db = require("../db");


router.post("/", authMiddleware, authRole(1), async (req, res) => {
    const {name, description, current_price, unit, quantity, min_order} = req.body;  //have  body: JSON.stringify(productData)}); in add products frontend
    if(!name || !current_price || !unit || !quantity || min_order === 0){
        return res.status(400).json({message: "Only description is not mandatory"});
    }

    const safeDescription = description || null;
    const userId = req.user.id;      //its from login where you wrote {id: user.users_id, email: user.email, role: user.role_id}, also in auth.js middleware, you wrote  req.user = decoded;

    try{
        db.query(
            "INSERT INTO products (name, description, current_price, unit, quantity, farmer_id, min_order, initial_quantity) values (?, ?, ?, ?, ?, ?, ?, ?)",
            [name, safeDescription, current_price, unit, quantity, userId, min_order, quantity],
            (err2) => {
                if(err2) return res.status(500).json(err2);
                res.json({message: "Product added successfully"});
            }
        );
    } catch(e){
        res.status(500).json(e);
    }
});

module.exports = router;