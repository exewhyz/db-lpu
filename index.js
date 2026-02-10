import "dotenv/config";

import express from "express";
import connectDb from "./db.js";

import { User } from "./models/user.model.js";

const PORT = process.env.PORT || 4000;

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.get("/users", async (req, res) => {
    try {
      const users = await User.find({})
      res.status(200).json({
        success :true,
        mesaage: "Users fetched successfully",
        data :users
      })
      
    } catch (error) {
      res.status(500).json({
        success: false,
        message: `Error while fetching users ${error.message}`
      })
    }
  
})

app.listen(PORT, async () => {
  await connectDb();
  console.log(`Server started on http://localhost:${PORT}`);
});
