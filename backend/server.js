const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

// Home
app.get("/", (req, res) => {
  res.send("Backend is running successfully!");
});

// Register User
app.post("/register", (req, res) => {
  const user = req.body;

  let users = [];

  if (fs.existsSync("users.json")) {
    users = JSON.parse(fs.readFileSync("users.json", "utf8"));
  }

  users.push(user);

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.json({
    message: "User registered successfully"
  });
});

// Get All Users
app.get("/users", (req, res) => {
  let users = [];

  if (fs.existsSync("users.json")) {
    users = JSON.parse(fs.readFileSync("users.json", "utf8"));
  }

  res.json(users);
});

// Update User
app.put("/users/:index", (req, res) => {
  let users = [];

  if (fs.existsSync("users.json")) {
    users = JSON.parse(fs.readFileSync("users.json", "utf8"));
  }

  const index = req.params.index;

  users[index] = req.body;

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.json({
    message: "User updated successfully"
  });
});

// Delete User
app.delete("/users/:index", (req, res) => {
  let users = [];

  if (fs.existsSync("users.json")) {
    users = JSON.parse(fs.readFileSync("users.json", "utf8"));
  }

  users.splice(req.params.index, 1);

  fs.writeFileSync("users.json", JSON.stringify(users, null, 2));

  res.json({
    message: "User deleted successfully"
  });
});

// Start Server
app.listen(5000, () => {
  console.log("Server is running on port 5000");
});