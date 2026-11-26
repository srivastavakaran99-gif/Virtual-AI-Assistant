import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    console.log("Request Cookies:", req.cookies);

    const token = req.cookies?.token;

    if (!token) {
      return res.status(401).json({
        message: "Authentication token not found. Please login again.",
      });
    }

    const verifiedToken = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = verifiedToken.userId;

    next();

  } catch (error) {
    console.error("Token Access Error:", error);

    return res.status(401).json({
      message: "Invalid or expired authentication token.",
    });
  }
};

export default isAuth;
