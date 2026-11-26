import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken from "../config/token.js";

// ================= COOKIE CONFIGURATION =================

const cookieOptions = {
  httpOnly: true,
  secure: true,
  sameSite: "None",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

// ================= SIGNUP =================

export const signUp = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required!",
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be at least 6 characters!",
      });
    }

    const existEmail = await User.findOne({ email });

    if (existEmail) {
      return res.status(400).json({
        message: "Email already exists!",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    const token = await genToken(user._id);

    if (!token) {
      throw new Error("JWT token generation failed!");
    }

    res.cookie("token", token, cookieOptions);

    console.log("Signup successful");
    console.log("JWT generated:", !!token);

    const userData = user.toObject();
    delete userData.password;

    return res.status(201).json(userData);

  } catch (error) {
    console.error("Signup Error:", error);

    return res.status(500).json({
      message: `Signup error: ${error.message}`,
    });
  }
};

// ================= LOGIN =================

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required!",
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        message: "Email doesn't exist!",
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        message: "Incorrect password!",
      });
    }

    const token = await genToken(user._id);

    if (!token) {
      throw new Error("JWT token generation failed!");
    }

    res.cookie("token", token, cookieOptions);

    console.log("Login successful");
    console.log("JWT generated:", !!token);

    const userData = user.toObject();
    delete userData.password;

    return res.status(200).json(userData);

  } catch (error) {
    console.error("Login Error:", error);

    return res.status(500).json({
      message: `Login error: ${error.message}`,
    });
  }
};

// ================= LOGOUT =================

export const logOut = async (req, res) => {
  try {
    res.clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "None",
      path: "/",
    });

    return res.status(200).json({
      message: "Logout successfully!",
    });

  } catch (error) {
    console.error("Logout Error:", error);

    return res.status(500).json({
      message: `Logout error: ${error.message}`,
    });
  }
};
