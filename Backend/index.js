import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import authRouter from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";

import cookieParser from "cookie-parser";
import cors from "cors";

import geminiResponse from "./gemini.js";

dotenv.config();

const app = express();

const PORT = process.env.PORT || 8000;

// ================= MIDDLEWARE =================

app.use(
  cors({
    origin: "https://virtual-ai-assistant-1-p2dn.onrender.com",
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());

// ================= ROUTES =================

app.use("/api/auth", authRouter);
app.use("/api/user", userRouter);

// ================= SERVER =================

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Server Startup Error:", error);
    process.exit(1);
  }
};

startServer();
