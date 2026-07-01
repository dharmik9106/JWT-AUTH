import User from "../Model/usermodel.js";
import HttpError from "./HttpError.js";
import jwt from "jsonwebtoken";

const auth = async (req, res, next) => {
  try {
    const authHeader = req.header("Authorization");

    console.log("Authorization:", authHeader);

    if (!authHeader) {
      return next(new HttpError("Authorization header is required", 400));
    }

    if (!authHeader.startsWith("Bearer ")) {
      return next(new HttpError("Invalid Authorization format", 401));
    }

    const token = authHeader.replace("Bearer ", "").trim();

    console.log("Token:", token);

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    console.log("Decoded:", decoded);

    const user = await User.findOne({
      _id: decoded._id,
      "tokens.token": token,
    });

    console.log("User:", user);

    if (!user) {
      return next(new HttpError("Unauthorized access", 401));
    }

    req.user = user;
    req.token = token;

    next();
  } catch (error) {
    console.log(error);
    return next(new HttpError(error.message, 401));
  }
};

export default auth;