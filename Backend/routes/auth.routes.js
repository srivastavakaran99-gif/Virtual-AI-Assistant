import express from "express";
import { logOut, signUp ,login } from "../controllers/auth.controller.js";
const authRouter = express.Router();


authRouter.post("/signup",signUp)
authRouter.post("/signin",login)
authRouter.get("/logOut",logOut)

export default authRouter