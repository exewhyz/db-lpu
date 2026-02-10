import "dotenv/config";

import express from "express";
import connectDb from "./db.js";

const PORT = process.env.PORT || 4000;

const app = express();

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(PORT, async () => {
  await connectDb();
  console.log(`Server started on http://localhost:${PORT}`);
});
