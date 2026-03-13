const jwt = require("jsonwebtoken");

function authMiddleware(req, res, next){
/*
Express automatically provides req, res, and next when it runs middleware.
You just define the middleware function, and Express takes care of calling it at the right time with the right arguments.
Express knows that middleware functions always have the signature (req, res, next)
*/
    const authHeader = req.headers["authorization"];   //you can send any custom header name; but they have to be same in both backend and frontend
/*
In JavaScript, you can access object properties in two ways:
Dot notation: req.headers.authorization
Bracket notation: req.headers["authorization"]
Both are valid. The difference is:
Dot notation only works with simple identifiers (no spaces, no hyphens).
Bracket notation works with any string, including ones with special characters.
*/
    if(!authHeader) return res.status(401).json({message: "No token provided"});
    const token = authHeader.split(" ")[1];
    if(!token) return res.status(401).json({message:"No token provided"});

    try{
        const decoded = jwt.verify(token, "my_secret_key");
        req.user = decoded;     //By default, req contains things like headers, body, params, etc.
                                // But you can also add your own custom properties to it.
                                //Now, any later middleware or route handler can access req.user without needing to verify the token again.
                                //Express gives you the req object, but you can attach any property you want to it. You could call it req.labib
        next();                 //next is a function provided by Express that says:
                                //“I’m done with my work, please move on to the next middleware or route handler.”
                                //If you don’t call next(), the request will hang (Express won’t know it should continue).
    } catch (err){
        return res.status(401).json({message: "Invalid token"});
    }
}

module.exports = authMiddleware;