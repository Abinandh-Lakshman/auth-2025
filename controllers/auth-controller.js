const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// register Controller
const registerUser = async (req, res) => {
  try {
    // extract user Information from our request body
    const { name, email, password, role } = req.body;

    // if the user is already exists in a database

    const checkExistingUser = await User.findOne({
      $or: [{ name }, { email }],
    });

    //$or method will check if the username or email or password already Exists in a database
    if (checkExistingUser) {
      return res.status(400).json({
        success: false,
        message:
          "The user Is Already Exist with Same UserName or Email Please Try with a Differnt UserName or Email",
      });
    }

    //hash User Password

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create a New User And Save in Your Database

    const newUser = new User({
      name,
      email,
      password: hashedPassword,
      role: role || "user",
    });

    await newUser.save();

    if (newUser) {
      res.status(201).json({
        success: true,
        message: "User Register is Successfull",
      });
    } else {
      res.status(400).json({
        success: false,
        message: "Unable to Register",
      });
    }
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "The Registration is Failed",
    });
  }
};

// login controller
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    // find if the current user is exist in a DataBase or Not

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid Credentials",
      });
    }
    // if the password is correct or Not
    const isPassword = await bcrypt.compare(password, user.password); // The User.password will check that the findone method la irukura user password um ithuvum same ah nu check pannum
    if (!isPassword) {
      return res.status(400).json({
        success: false,
        message: "Invalid Credentials",
      });
    }

    // Create UserToken

    const accessToken = jwt.sign(
      {
        userId: user._id,
        email: user.email,
        role: user.role,
      },
      process.env.JWT_SECRET_KEY,
      {
        expiresIn: "15m",
      }
    );
    res.status(200).json({
      success: true,
      message: "Logged in Successful",
      accessToken,
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "The Login is Failed",
    });
  }
};
const changePassword = async (req, res) => {
  try {
    // fetching the current UserId
    const userId = req.emailInfo.userId;
    // extracting the old and new Projects
    const { oldPassword, newPassword } = req.body;
    // find the current User Loggined
    const user = await User.findById(userId);
    // if the user doesnt exist
    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Cannot Find the User",
      });
    }

    // check If the Old Password is Correct
    const isPasswordMatch = await bcrypt.compare(oldPassword, user.password);
    if (!isPasswordMatch) {
      return res.status(400).json({
        success: false,
        message: "Your Old Password is Wrong",
      });
    }
    // hash the new Password
    const salt = await bcrypt.genSalt(10);
    const newhashedPassword = await bcrypt.hash(newPassword,salt);

    // Update the New Password
    user.password = newhashedPassword;
    await user.save();
    res.status(200).json({
      success: true,
      message: "Password is Changed",
    });
  } catch (e) {
    console.log(e);
    res.status(500).json({
      success: false,
      message: "The Login is Failed",
    });
  }
};
module.exports = { registerUser, loginUser ,changePassword};
