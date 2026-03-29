const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  phone: String,
  wallet: { type: Number, default: 100 },
  freeChances: { type: Number, default: 2 }
});

module.exports = mongoose.model("User", userSchema);