//Write controllers for Authentication
import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import genToken from "../config/token.js";

/*========================================================================*/

//Controller for Signup
export const signUp = async (req, res) => {
  console.log("Data base")
  try {
    const { name, email, password } = req.body;

    const existEmail = await User.findOne({ email });
    if (existEmail) {
      return res.status(400).json({
        message: "Email already exists !",
      });
    }
    if (password.length < 6) {
      return res.status(400).json({
        message: "Password must be atleast 6 character",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      name: name,
      password: hashedPassword,
      email,
    });
    const token = await genToken(user._id);
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "None",
      secure: true,
    });
    return res.status(201).json(user);
  } catch (error) {
    console.log(error.response.data);
    return res.status(500).json({ message: `sign up error ${error}` });
  }
};

//Controller for Login
export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Email does'nt exists !" });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({ message: "Incorrect password!" });
    }

    const token = await genToken(user._id);
    console.log("Cookies:", req.cookies);
console.log("Token:", token);
    res.cookie("token", token, {
      httpOnly: true,
      maxAge: 7 * 24 * 60 * 60 * 1000,
      sameSite: "None",
      secure: true,
    });
    return res.status(200).json(user);
  } catch (error) {
    return res.status(500).json({ message: `Login error ${error}` });
  }
};

//Controller for LogOut
export const logOut = async (req, res) => {
  try {
    res.clearCookie("token");
    return res.status(200).json({ message: "logOut successfully" });
  } catch (error) {
    return (
      res.status(500),
      json({
        message: `LogOut error ${error}`,
      })
    );
  }
};
