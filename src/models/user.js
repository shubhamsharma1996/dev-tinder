const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      minlength: 4,
      maxlength: 20,
      trim: true,
    },
    lastName: {
      type: String,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
    },
    number: {
      type: String,
      maxlength: 10,
      minlength: 10,
      trim: true,
    },
    age: {
      type: Number,
      min: 18,
      max: 100,
    },
    sex: {
      type: String,
      enum: ["male", "female", "other"],
    },
  },
  { timestamps: true },
);

const UserModel = mongoose.model("User", UserSchema);

module.exports = UserModel;
