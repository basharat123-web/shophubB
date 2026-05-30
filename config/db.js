const mongoose = require("mongoose");

// Initialize Mongoose Database Connection helper
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGO_URI;
    if (!mongoUri) {
      throw new Error("MONGO_URI environment variable is missing inside configuration.");
    }

    const conn = await mongoose.connect(mongoUri);

    console.log(`[Database] MongoDB connected successfully: ${conn.connection.host}`);
  } catch (error) {
    console.error(`[Database Error] MongoDB connection failure: ${error.message}`);
    if (process.env.NODE_ENV === "production") {
      process.exit(1); // Crash app in production
    } else {
      console.warn("WARNING: Database connection failed. Running server without database connection in development mode.");
    }
  }
};

// Monitor Mongoose connection events
mongoose.connection.on("error", (err) => {
  console.error(`[Database Event] Mongoose connection error: ${err.message}`);
});

mongoose.connection.on("disconnected", () => {
  console.warn("[Database Event] Mongoose disconnected from MongoDB server.");
});

module.exports = connectDB;
