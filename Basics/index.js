const express = require('express');
const app = express();
app.use(express.json());

const users = []; // In-memory user store for demonstration

app.post("/signup", function(req, res) {
     // Signup logic here
     res.send("User signed up");
})

app.post("/signin", function(req, res) {
     // Signin logic here
     res.send("User signed in");
 })

app.listen(3000);