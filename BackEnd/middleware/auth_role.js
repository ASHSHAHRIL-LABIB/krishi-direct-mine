function authorizeRole(requiredRole){
    return (req, res, next) => {
        const user = req.user;
/*
authorizeRole itself is not middleware.
It’s a function that returns middleware.
When you call authorizeRole(2), you’re telling it: “Build me a middleware that only allows role 2.”
That returned function does have (req, res, next) as parameters — that’s the actual middleware Express will run.
*/
        if(!user){
            return res.status(401).json({message: "Not logged in"});
        }

        if(user.role !== requiredRole){        //5==="5"  false; 5=="5" true;
            return res.status(403).json({message: "Access denied"});
        }

        next();
    };
}

module.exports = authorizeRole;