import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const MONGO_URL = process.env.MONGO_URL;

if (!MONGO_URL) {
  throw new Error("MONGO_URL not defined in environment variables");
}

let cached = global.mongoose;

if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}

const dbConnect = async () => {
  // 1️⃣ Reuse existing connection
  if (cached.conn) {
    return cached.conn;
  }

  // 2️⃣ Create new connection only once
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGO_URL, {
        bufferCommands: false,
      })
      .then((mongooseInstance) => {
        console.log("✅ Database Connected");
        return mongooseInstance;
      })
      .catch((err) => {
        console.error("❌ Database Connection Failed:", err);
        cached.promise = null; // reset so next call can retry
        throw err;
      });
  }

  cached.conn = await cached.promise;
  return cached.conn;
};

export default dbConnect;
