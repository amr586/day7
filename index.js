const express = require("express");
const app = express();
const mongoose = require("mongoose");
const userRoute = require("./routes/user");
app.use(express.json());

app.use("/user", userRoute);
mongoose
  .connect("mongodb://localhost:27017/amazon")
  .then(() => {
    console.log("connected to db");
  })
  .catch((err) => {
    console.log(err);
  });
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});

/////npm init
///npm i express nodemon
//// controllers routes models
////controllers  logic js    from models
///routes  link to controllers
///index.js  link to routes


///create a new project name library
///models book.js user.json  (customer-publisher)   cart.js
///controllers bookController.js userController.js cartController.js 
/// (getall, getby-id, create, update, delete)
///routes book.js user.js cart.js
//index.js
