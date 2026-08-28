import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    console.log("Cookies:", req.cookies);

    const token = req.cookies.token;

    console.log("Token from cookie:", token);

    if (!token) {
      return res.status(400).json({
        message: "Token doesnt Find !"
      });
    }
    console.log("isAuth Token",token)
    const verifiedToken = await jwt.verify(
      token,
      process.env.JWT_SECRET
    );

    req.userId = verifiedToken.userId;

    next();

  } catch (error) {
    console.log("Token Access Error:", error);

    return res.status(500).json({
      message: "isAuth Error .... !"
    });
  }
};
export default isAuth;
