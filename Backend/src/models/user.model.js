const mongoose = require("mongoose");
const Module = require("node:module");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    unique: [true, "username already taken"],
    requied: true,
  },
  email: {
    type: String,
    unique: [true, "Account Already exist with this email"],
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
});

const userModel = mongoose.model("users", userSchema);

module.exports = userModel;
