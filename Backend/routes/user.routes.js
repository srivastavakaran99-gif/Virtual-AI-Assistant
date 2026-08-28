import express from "express";
import isAuth from "../middlewares/isAuth.js"
import {  askToAssistant, getCurrentUser, updateAssistant } from "../controllers/user.controller.js";
import upload from "../middlewares/multer.js";

const userRouter = express.Router();

userRouter.get("/current",isAuth,getCurrentUser)
userRouter.post("/update",isAuth,upload.single("assistantImage"),updateAssistant,(req,res,next)=>{
console.log("phase 2")
})
userRouter.post("/asktoassistant",isAuth, askToAssistant)


export default userRouter