const express = require("express");
const connectDb = require("./configure/database");
const app = express();
const UserModel = require("./models/user");

app.use(express.json());

/**
 * Create a new user
 * example request body:
 * {
 *   "firstName": "John",
 *   "lastName": "Doe",
 *   "email": "johndoe@example.com"
 * }
 */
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

/**
 * GET /getUsers
 * Fetch all users from the database
 * Response:
 * {
 *   "users": [
 *     {
 *       "_id": "user_id",
 *       "firstName": "John",
 *       "lastName": "Doe",
 *       "email": "johndoe@example.com"
 *     }
 *   ],
 *   "message": "Users fetched successfully"
 * }
 */

app.get("/getUsers", async (req, res) => {
  try {
    const users = await UserModel.find();
    res.status(200).json({ users, message: "Users fetched successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * GET /getUserByQuery
 * Fetch a user based on query parameters (firstName, lastName, email)
 * Request body:
 * {
 *   "firstName": "John",
 *   "lastName": "Doe",
 *   "email": "johndoe@example.com"
 * }
 */
app.get("/getUserByQuery", async (req, res) => {
  try {
    const { firstName, lastName, email } = req.body;
    const User = await UserModel.find({ firstName, lastName, email });
    if (!User) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ User, message: "User fetched successfully" });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

/**
 * PATCH /user/:id
 * update a user based on the provided userId in the request params
 * Request params:
 * {
 *   "id": "user_id_to_update"
 * }
 * Request body:
 * {
 *   "firstName": "UpdatedFirstName",
 * }
 */
app.patch("/user/:id", async (req, res) => {
  try {
    const id = req.params.id;
    const updateUser = await UserModel.findByIdAndUpdate(id, req.body);
    if (!updateUser) {
      return res.status(404).json({ message: "User not found" });
    }
    console.log(updateUser);
    res.status(200).json({ message: "User updated successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * PATCH /userByEmail
 * update a user based on the provided email in the request body
 * Request body:
 * {
 *   "email": "user_email_to_update",
 */

app.patch("/user", async (req, res) => {
  try {
    const { email, ...updatedData } = req.body;
    const updatedUser = await UserModel.findOneAndUpdate(
      { email },
      updatedData,
      { returnDocument: "after" },
    );
    if (!updatedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User updated successfully", updatedUser });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * DELETE /user
 * Delete a user based on the provided userId in the request body
 * Request body:
 * {
 *   "userId": "user_id_to_delete"
 * }
 * Response:
 * {
 *   "message": "User deleted successfully"
 * }
 */
app.delete("/user", async (req, res) => {
  try {
    const id = req.body.userId;
    const deletedUser = await UserModel.findByIdAndDelete(id);
    if (!deletedUser) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json({ message: "User deleted successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/**
 * Error handling middleware
 * This middleware will catch any errors that occur in the routes and send a 500 response
 * with a generic error message. You can customize this to handle different types of errors
 * and send more specific responses if needed.
 */

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something went wrong!");
});

/**
 * Database connection
 */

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

/**
 * PUT = Replace the resource
 * PATCH = Partially update the resource
 *
 */
