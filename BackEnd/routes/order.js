const express = require("express");
const router = express.Router();
const authMiddleware = require("../middleware/auth");
const authRole = require("../middleware/auth_role")
const db = require("../db");

router.post("/", authMiddleware, authRole(2), async(req, res) => {
    const userId = req.user.id;
    const {items} = req.body;      //you have  body: JSON.stringify({items: orderItems}) in products frontend; the backend must destructure the same name used in the JSON.
                                  //“Take the items property from the request body.” If you had JSON.stringify({labib: orderItems}) you'd ahve to use {labib}

    if(!items || items.length === 0){
        return res.status(400).json({message:"No items provided"});
    }

    db.query(
        "insert into orders (users_id) values (?)",
        [userId], (err, result) => {
            if(err) return res.status(500).json(err);

            const productIds = items.map(i => i.product_id);
            db.query(
                "select products_id, current_price from products where products_id in (?)",
                [productIds], (err, rows) => {
                    if(err) return res.status(500).json(err);
                    const priceMap = {};    //empty JavaScript object
                    rows.forEach(r => priceMap[r.products_id] = r.current_price);      //.forEach(...) loops through each element in the array.; rows is returned by select
                                                                                        //object property access using bracket notation.: priceMap[r.products_id]
                    const orderId = result.insertId;         //primary key returned by insert into orders is insertId
                    const values = items.map(i => [
                        orderId, i.product_id, i.quantity,
                        priceMap[i.product_id]
                    ]);

                    db. query(
                        "insert into order_items (order_id, product_id, quantity, price_at_time) values ?",
                        [values], (err2) => {
                            if(err2) return res.status(500).json(err2);

                            const updateQty = "update products set quantity = quantity - ? where products_id = ?";
                            items.forEach(i => {
                                db.query(updateQty, [i.quantity, i.product_id]);
                            });
                            res.json({message: "Order placed successfullyy"});
                        }
                    );
                }
            )
        }
    );
});

module.exports = router;