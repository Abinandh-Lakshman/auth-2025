require("dotenv").config();
const connectToDb = require("./databse/db");
const express = require("express");
const authRoutes = require("./routes/auth-routes");
const homeRoutes = require("./routes/home-routes");
const adminRoutes = require("./routes/admin-route");
const { registerUser, loginUser } = require("./controllers/auth-controller");
const uploadVideo = require("./routes/video-routes");

const app = express();
app.use(express.json());
const PORT = process.env.PORT || 4000;
app.use("/api/auth", authRoutes);
app.use("/api/home", homeRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/video", uploadVideo);

app.listen(PORT, () => {
  console.log(`The Port is running on ${PORT}`);
});

connectToDb();
