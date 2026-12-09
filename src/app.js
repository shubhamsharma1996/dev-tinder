const express = require("express");
const connectDb = require("./configure/database");
const app = express();
const UserModel = require("./models/user");

app.use(express.json());

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});

app.post("/signup", async (req, res) => {
  try {
    const { firstName, lastName, email, number, age } = req.body;
    const newUser = new UserModel({
      firstName,
      lastName,
      email,
      number,
      age,
    });
    await newUser.save();
    res.status(201).json({ message: "User created successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

app.get("/getUsers", async (req, res) => {
  try {
    const users = await UserModel.find();
    res.status(200).json({ users, message: "Users fetched successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

connectDb()
  .then(() => {
    console.log("Database connected successfully");
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  })
  .catch((err) => {
    console.error("Database connection failed", err);
  });
