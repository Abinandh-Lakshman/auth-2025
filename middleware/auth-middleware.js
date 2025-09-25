const jwt = require("jsonwebtoken");
const authMiddle = (req, res, next) => {
  const authHeader = req.headers["authorization"]; // headers can be found in postman in headers there are authorization where we can find bearer tokens
  console.log(authHeader);

  const token = authHeader && authHeader.split(" ")[1];
  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Access Denied No token provided.",
    });
  }
  // decode

  try {
    const decodedToken = jwt.verify(token, process.env.JWT_SECRET_KEY);
    console.log(decodedToken);

    req.emailInfo = decodedToken;

    next();
  } catch (e) {
    res.status(500).json({
      success: false,
      message: "Access Denied No token provided.",
    });
  }
};
module.exports = authMiddle;
