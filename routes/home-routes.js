const express = require("express");
const authMiddle = require("../middleware/auth-middleware");
const router = express.Router();

router.get("/welcome", authMiddle, (req, res) => {
  const { userId, email, role } = req.emailInfo;

  res.json({
    message: "Welcome to the Home Page",
    user: {
      _id: userId,
      email,
      role,
    },
  });
});

module.exports = router;
