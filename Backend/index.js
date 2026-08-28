import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from 'cors'
import userRouter from "./routes/user.routes.js";
import geminiResponse from "./gemini.js";



const app = express();
app.use(cors({
  origin: [
    "http://localhost:3000",
    "https://virtual-ai-assistant-1-p2dn.onrender.com"
  ],
  credentials: true
}));
const PORT = process.env.PORT || 8000;
//========================================================================
app.use(express.json())
app.use(cookieParser())



app.use("/api/auth",authRouter)
app.use("/api/user",userRouter,(req,res,next)=>{
  console.log("Phase 1")
})
// app.get("/", async (req, res, next) => {
//   try {
//     const prompt = req.query.prompt;
//     const data = await geminiResponse(prompt);
//       if(!data){
//       throw new Error("Gemini data not return")
//     }
//     console.log("data :" , data)
//     res.json({ data });
//   } catch (error) {
//     next(error);
//   }
// });
// app.use((err, req, res, next)=>{
//   console.log("Global Server Error : " , err)
//   res.status(500).json({
//     message:`Global server Error : ${err}`
//   })
// })
app.listen(PORT, () => {
  connectDB();
  console.log(`Server is running on port ${PORT}`);
});

