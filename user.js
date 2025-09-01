const fs = require("fs");
const getAllUsers = (req, res) => {
  let user = fs.readFileSync("./models/user.json", "utf-8");
  user = JSON.parse(user);
  res.status(200).json(user);
};
const createUser=(req, res) => {
  //   res.status(201).json({ message: "Resource created" });
  const newUser = req.body;
  let user = fs.readFileSync("./models/user.json", "utf-8");
  user = JSON.parse(user);
  user.push(newUser);
  fs.writeFileSync("./models/user.json", JSON.stringify(user));
  res.status(201).json({ message: "User created" });
};
const updateUser= (req, res) => {
  res.status(200).json({ message: "Resource updated" });
};
module.exports = { getAllUsers, createUser, updateUser };
