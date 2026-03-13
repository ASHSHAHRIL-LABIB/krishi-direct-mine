const express = require("express");
const router = express.Router();
const OpenAi = require("openai");

const openai = new OpenAi({
    apiKey: process.env.OPENAI_API_KEY
});

router.post("/", async(requestAnimationFrame, res) => {
    const {name, price, quantity, available, minOrder} = requestAnimationFrame.body;
    const prompt = `
    Product: ${name}
    Price: ${price}
    Requested quantity: ${quantity}
    Available stock: ${available}
    Minimum order: ${minOrder}

    Is this purchase feasible for a buyer?
    Give a short explanation.
    `;

    const completion = await openai.chat.completions.create({
        model: "gpt-4.1-mini",
        messages: [{role:"user", content: prompt}]
    });

    res.json({
        result: completion.choices[0].message.content
    });
});

module.exports = router;