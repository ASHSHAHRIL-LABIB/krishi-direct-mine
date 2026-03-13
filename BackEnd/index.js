//require("dotenv").config();

const express = require("express");
const cors = require("cors");
const authRoutes = require("./routes/auth");
//const authMiddleware = require("./middleware/auth");
//const authorizeRole = require("./middleware/auth_role");
const productRoutes = require("./routes/products");
const addProductRoutes = require("./routes/addProducts")
const orderRoutes = require("./routes/order.js");
//const adviceRoutes = require("./routes/aiAdvice.js");


const app = express();                                                  //express is the framework running API.
                                                                        //cors is the middleware that makes sure frontend (likely running on a different port/domain) can talk to backend without being blocked by the browser.
                                                                        //creating an Express application instance and storing it in a variable called app: const app = express();
app.use(cors());
app.use(express.json());                                            //JSON is a lightweight format for storing and transporting data, often used when data is sent from a server to a web page
app.use("/auth", authRoutes);                                       //express.json() is middleware that tells Express:
                                                                    //“Whenever a request comes in with Content-Type: application/json, parse the body into a JavaScript object and attach it to req.body.
app.use("/products", productRoutes);                                //To parse something means to analyze raw data and convert it into a structured format that your program can understand and work with.
app.use("/addProducts", addProductRoutes);
app.use("/order", orderRoutes);
//app.use("/ai-check", adviceRoutes);


app.get("/", (req, res) => {                       //safety checkyp
    res.send("Krishi Direct API running");
});

/*

app.post("/login", (req, res) => {
    console.log(req.body);
    res.json({message: "Login received"});
}); 
                                                //initially when backend wasn't ready used these
app.post("/products", authMiddleware, authorizeRole(1), (req, res) => {
    console.log("User ID: ", req.user.id);
    res.json({message: "Product received" });
});

*/

app.listen(3000, () => {                       // tells Express app to start listening for incoming HTTP requests on port 3000. Without it, server won’t actually run    
    console.log("Server running on port 3000");          //The callback (() => { console.log("Server running...") }) runs once, immediately after the server successfully starts.
});
//Express app starts a process that keeps listening for incoming requests on port 3000