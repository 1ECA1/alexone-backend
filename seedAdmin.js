
import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import Admin from "./src/models/Admin.js";

dotenv.config();

const createAdmin = async () => {
  try {
    const isProduction = process.env.NODE_ENV === "production";

    const mongoURI = isProduction
      ? process.env.MONGO_URI
      : process.env.MONGODB_URI;

    const email = isProduction
      ? process.env.ADMIN_EMAIL_PRODUCTION
      : process.env.ADMIN_EMAIL;

    const password = isProduction
      ? process.env.ADMIN_PASSWORD_PRODUCTION
      : process.env.ADMIN_PASSWORD;

    if (!mongoURI || !email || !password) {
      throw new Error("Missing required environment variables");
    }

    if (password.length < 12) {
      throw new Error("Admin password must be at least 12 characters");
    }

    await mongoose.connect(mongoURI);

    console.log("Connected to MongoDB");
    console.log(`Database: ${mongoose.connection.name}`);
    console.log(`Environment: ${isProduction ? "production" : "development"}`);

    const normalizedEmail = email.toLowerCase().trim();

    const existingAdmin = await Admin.findOne({
      email: normalizedEmail
    });

    if (existingAdmin) {
      console.log("Admin account already exists. No changes made.");
      return;
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    await Admin.create({
      email: normalizedEmail,
      password: hashedPassword
    });

    console.log("Admin account created successfully!");
    console.log(`Admin email: ${normalizedEmail}`);

  } catch (error) {
    console.error("Admin creation failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

createAdmin();
