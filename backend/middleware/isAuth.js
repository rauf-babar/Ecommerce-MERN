import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    let token = req.cookies.token;

    if (!token) {
      return res
        .status(400)
        .json({ msg: "Please login to access this resource" });
    }

    let verifyToken = jwt.verify(token, process.env.JWT_SECRET);

    if (!verifyToken) {
      return res.status(400).json({ msg: "Invalid token" });
    }
    
    req.userId = verifyToken.userID;
    next();
    
  } catch (error) {
    console.log("isAuth Error");
    return res.status(500).json({ msg: `isAuth Error ${error}` });
  }
};

export default isAuth;
