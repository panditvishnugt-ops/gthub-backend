require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URL);

const User = require("./models/User");

// TEST API
app.get("/", (req, res) => {
  res.send("GT Hub Backend Running ✅");
});

// PLAY GAME
app.post("/play", async (req, res) => {
  const { userId, number } = req.body;

  let user = await User.findById(userId);

  let result, win = false;

  if (user.freeChances > 0) {
    result = number;
    user.freeChances--;
    win = true;
    user.wallet += 20;
  } else {
    result = Math.floor(Math.random() * 10) + 1;

    if (result === number) {
      win = true;
      user.wallet += 50;
    } else {
      user.wallet -= 10;
    }
  }

  await user.save();

  res.json({ result, win, wallet: user.wallet });
});

app.listen(process.env.PORT || 5000, () =>
  console.log("Server running 🚀")
);