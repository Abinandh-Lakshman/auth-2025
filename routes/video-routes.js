const express = require("express")
const authMiddle = require("../middleware/auth-middleware");
const adminMiddleWare= require("../middleware/admin-middleware")
const multerMiddleware = require("../middleware/Video-middleware")
const {uploadVideo,fetchVideos,deleteVideo} = require("../controllers/videos-controller")


const router = express.Router()

// upload the image 
 router.post("/upload",authMiddle,adminMiddleWare,multerMiddleware.single("video"),uploadVideo)

 router.get("/get",authMiddle,fetchVideos)
 //delete video

 //68d39cac3663c88fd46c74f1
 router.delete("/:id",authMiddle,adminMiddleWare,deleteVideo)

// get All the images 

router.get("/upload",(req,res)=>{

})



module.exports = router