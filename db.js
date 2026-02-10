import mongoose from "mongoose";

const URI = process.env.MONGODB_URI;

const connectDb = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("Database is connected");
    });

    mongoose.connection.on("error", (error) => {
      console.log("Error connecting with DB", error.message);
    });

    await mongoose.connect(URI);
  } catch (error) {
    console.log("Failed to connect with db", error.message);
    process.exit(1);
  }
};

export default connectDb;
