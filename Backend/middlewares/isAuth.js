import jwt from "jsonwebtoken";

// const isAuth = async (req, res, next) => {
//   // console.log("phase 3")
//   //  console.log("req.userId:", req.userId);
//   try {
//     const token = req.cookies.token;

//     if (!token) {
//       return res.status(400).json({ message: "Token doesnt Find !" });
//     }
//     const verifiedToken = await jwt.verify(token, process.env.JWT_SECRET);
//     // console.log("verifiedtoken :",verifiedToken)
//     req.userId = verifiedToken.userId;
//     // console.log("req userid :", req.userId);
//     next();
//   } catch (error) {
//     console.log("Token Access Error  :", error);
//     return res.status(500).json({
//       message: "isAuth Error .... !",
//     });
//   }
// };
const isAuth = async (req, res, next) => {
  try {
    console.log("Cookies:", req.cookies);

    const token = req.cookies.token;

    if (!token) {
      return res.status(400).json({ message: "Token doesnt Find !" });
    }

    const verifiedToken = await jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.userId = verifiedToken.userId;

    next();
  } catch (error) {
    console.log("Token Access Error:", error);

    return res.status(500).json({
      message: "isAuth Error .... !",
    });
  }
};

export default isAuth;
