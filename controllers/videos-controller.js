const Video = require("../models/img");
const {} = require("../helpers/cloudinaryHelper");
const uploadToCloudinary = require("../helpers/cloudinaryHelper");
const { video } = require("../config/cloudinary");
const cloudinary = require("../config/cloudinary");

const uploadVideo = async (req, res) => {
  try {
    // Check if file is missing in req object
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "The File is Required Please Upload an Image",
      });
    }

    // if not missing upload to cloudinary
    const { url, publicId } = await uploadToCloudinary(req.file.path); // this will return the url: result.secure_url, publicId: result.public_id

    // store the image url and public id along with the uploaded user id in database

    const newlyUpdatedImage = new Video({
      url,
      publicId,
      uploadedBy: req.emailInfo.userId,
    });

    await newlyUpdatedImage.save();
    res.status(200).json({
      success: true,
      message: "Image Uploaded SuccessFully",
      image: newlyUpdatedImage,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Something Went Wrong Please Try Again",
    });
  }
};

const fetchVideos = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 5;
    const skip = (page - 2) * limit;

    const sortBy = req.query.sortBy || "createdAt";
    const sortOrder = req.query.sortOrder === "asc" ? 1 : -1;
    const totalImages = await Video.countDocuments();
    const totalPages = Math.ceil(totalImages / limit);

    const sortObj = {};
    sortObj[sortBy] = sortOrder;

    const videos = await Video.find(sortObj).skip(skip).limit(limit);
    if (video) {
      res.status(200).json({
        success: true,
        currentPage: page,
        totalPages: totalPages,
        totalImages: totalImages,
        data: videos,
      });
    }
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Something Went Wrong Please Try Again",
    });
  }
};

const deleteVideo = async (req, res) => {
  try {
    const getCurrentIdofImage = req.params.id;
    const userId = req.emailInfo.userId;
    const video = await Video.findById(getCurrentIdofImage);

    if (!video) {
      return res.status(400).json({
        success: true,
        message: "Video is Not Found",
      });
    }
    // Check If this Image is uploaded by the current user who is trying to delete this image
    if (video.uploadedBy.toString() !== userId) {
      return res.status(404).json({
        success: False,
        message: "You are not authorized to delte this Image",
      });
    }
    // delete the image form the cloudinary

    await cloudinary.uploader.destroy(video.publicId);
    // delete this image from mongo db
    await Video.findByIdAndDelete(getCurrentIdofImage);

    res.status(200).json({
      success: true,
      message: "Image Deleted Successfully",
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "Something Went Wrong Please Try Again",
    });
  }
};
module.exports = { uploadVideo, fetchVideos, deleteVideo };
