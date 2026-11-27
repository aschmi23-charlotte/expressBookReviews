const express = require('express');
const jwt = require('jsonwebtoken');
const session = require('express-session')
const customer_routes = require('./router/auth_users.js').authenticated;
const genl_routes = require('./router/general.js').general;
let JWT_SECRET = require("./router/auth_users.js").JWT_SECRET;
const app = express();

app.use(express.json());

app.use("/customer", session({secret:"fingerprint_customer",resave: true, saveUninitialized: true}))

app.use("/customer/auth/*", function auth(req,res,next){
    // Check whether the user has an access token in their session
    const token = req.session.accessToken;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized: No access token found."
        });
    }

    // Verify the access token
    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) {
            return res.status(401).json({
                message: "Unauthorized: Invalid access token."
            });
        }

        // Store the decoded user information for later use
        req.user = decoded;

        // Allow the request to continue
        next();
    });
});
 
const PORT =5000;

app.use("/customer", customer_routes);
app.use("/", genl_routes);

app.listen(PORT,()=>console.log("Server is running"));
