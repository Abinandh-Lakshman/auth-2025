const express = require("express")
const {loginUser,registerUser,changePassword} = require("../controllers/auth-controller")
const router = express.Router()
const authMiddle = require("../middleware/auth-middleware")
//All Routes are related to Authentication and Authorization

router.post("/register",registerUser )

router.post("/login",loginUser)

router.post("/change-password",authMiddle,changePassword)



module.exports = router