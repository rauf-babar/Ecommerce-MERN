import jwt from "jsonwebtoken";

const adminAuth = async (req, res, next) => {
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
    
    req.adminEmail = process.env.ADMIN_EMAIL;
    next();
    
  } catch (error) {
    console.log("adminAuth Error");
    return res.status(500).json({ msg: `adminAuth Error ${error}` });
  }
};

export default adminAuth;
