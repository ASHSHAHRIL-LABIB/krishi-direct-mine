const express = require("express");
const router = express.Router();
const db = require("../db");
const authMiddleware = require("../middleware/auth");

router.get("/", authMiddleware, (req, res) => {
    db.query(
        "select products_id, name, current_price, unit, quantity, created_at, description, min_order from products",
        (err, result) => {
            if(err){
                return res.status(500).json({message: "DB error"});
            }

            res.json(result);
        }
    );
});

module.exports = router;