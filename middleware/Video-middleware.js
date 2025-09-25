const multer = require("multer");

const path = require("path");

// setting the multer storage

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "upload/");
  },
  filename: function (req, file, cb) {
    cb(
      null,

      file.fieldname + "-" + Date.now() + path.extname(file.originalname)
    );
  },
});

// File Filter Function

const checkFileFilter = (req, file, cb) => {
  if (file.mimetype.startsWith("video")) {
    cb(null, true);
  }else{
    cb(new Error("This is Not an Video, Please Upload an Video"))
  }
};

// Created Multer Middleware

module.exports = multer({
  storage : storage,
  fileFilter : checkFileFilter,
  limits:{
    fileSize: 200 * 1024 * 1024 // 10mb
  }
})
