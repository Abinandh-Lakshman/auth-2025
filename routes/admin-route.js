const express = require("express");
const router = express.Router();
const authMiddle = require("../middleware/auth-middleware");
const adminMiddleWare= require("../middleware/admin-middleware")

// 

router.get("/welcome", authMiddle,adminMiddleWare,(req, res) => {
  res.json({
    message: "Welcome Admin",
  });
});

module.exports = router;
