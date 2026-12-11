
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const isProduction = process.env.NODE_ENV === "production";

    const mongoURI = isProduction
      ? process.env.MONGO_URI
      : process.env.MONGODB_URI;

    if (!mongoURI) {
      throw new Error(
        `MongoDB URI missing for ${isProduction ? "production" : "development"}`
      );
    }

    const connection = await mongoose.connect(mongoURI);

    console.log("MongoDB connected successfully");
    console.log(`Database: ${connection.connection.name}`);
    console.log(`Environment: ${isProduction ? "production" : "development"}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
