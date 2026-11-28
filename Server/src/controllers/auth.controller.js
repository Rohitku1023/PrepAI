import userModel from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import tokenBlacklist from "../models/blacklist.model.js";

const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
};

/**
 * @name registerUser
 * @description register a new user, expects username, email and password in the request
 * @access public
 */
const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    if (!username || !email || !password) {
      return res.status(400).json({ message: "Please provide username, email and password" });
    }

    const existingUser = await userModel.findOne({ $or: [{ username }, { email }] });
    if (existingUser) {
      return res.status(400).json({ message: "Account with this username or email already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 12);
    const user = await userModel.create({ username, email, password: hashedPassword });

    const token = jwt.sign({ userId: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.cookie("token", token, { ...cookieOptions, maxAge: 24 * 60 * 60 * 1000 });

    return res.status(201).json({
      message: "User registered successfully",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/**
 * @name loginUser
 * @description login a user, expects email and password in the request
 * @access public
 */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Please provide email and password" });
    }

    const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign({ userId: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.cookie("token", token, { ...cookieOptions, maxAge: 24 * 60 * 60 * 1000 });

    return res.status(200).json({
      message: "User logged in successfully",
      token,
      user: {
        id: user._id,
        username: user.username,
        email: user.email,
      },
    });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

/**
 * @name logoutUser
 * @description logout a user, clears the authentication cookie and adds the token in the blacklist
 * @access public
 */
const logoutUser = async (req, res) => {
  const token = req.cookies.token;
  if (token) {
    await tokenBlacklist.create({ token });
  }
  res.clearCookie("token", cookieOptions);
  return res.status(200).json({ message: "User logged out successfully" });
};

/**
 * @name getMe
 * @description get the current logged in user details.
 * @access private
 */
async function getMe(req, res) {
  const user = await userModel.findById(req.user.userId);

  res.status(200).json({
    message: "User details fetched successfully",
    user: {
      id: user._id,
      username: user.username,
      email: user.email,
    },
  });
}

export default { registerUser, loginUser, logoutUser, getMe };







// import userModel from "../models/user.model.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import tokenBlacklist from "../models/blacklist.model.js";


// /**
//  * 
//  * @name registerUser
//  * @description register a new user,expects username, email and password in the request
//  * @access public
//  */
// const registerUser = async (req, res) => {
//   try {
//     const { username, email, password } = req.body;
//     if (!username || !email || !password) {
//       return res.status(400).json({ message: "Please provide username, email and password" });
//     }

//     const existingUser = await userModel.findOne({ $or: [{ username }, { email }] });
//     if (existingUser) {
//       return res.status(400).json({ message: "Account with this username or email already exists" });
//     }

//     const hashedPassword = await bcrypt.hash(password, 12);
//     const user = await userModel.create({ username, email, password: hashedPassword });

//     const token = jwt.sign({ userId: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" });
//     res.cookie("token", token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 }); // Set cookie for 1 day

//     return res.status(201).json({
//       message: "User registered successfully",
//       token,
//       user: {
//         id: user._id,
//         username: user.username,
//         email: user.email,
//       },
//     });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// /**
//  * @name loginUser
//  * @description login a user, expects email and password in the request
//  * @access public
//  */
// const loginUser = async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     if (!email || !password) {
//       return res.status(400).json({ message: "Please provide email and password" });
//     }

//     const user = await userModel.findOne({ email });
//     if (!user) {
//       return res.status(400).json({ message: "Invalid credentials" });
//     }

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) {
//       return res.status(400).json({ message: "Invalid credentials" });
//     }

//     const token = jwt.sign({ userId: user._id, username: user.username }, process.env.JWT_SECRET, { expiresIn: "1d" });
//     res.cookie("token", token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 }); // Set cookie for 1 day

//     return res.status(200).json({
//       message: "User logged in successfully",
//       token,
//       user: {
//         id: user._id,
//         username: user.username,
//         email: user.email,
//       },
//     });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };

// /**
//  * @name logoutUser
//  * @description logout a user, clears the authentication cookie and add the token in the blacklist
//  * @access public
//  */
// const logoutUser = async (req, res) => {
//     const token = req.cookies.token;
//   if (token) {
//     await tokenBlacklist.create({ token }); // Add token to blacklist (implementation depends on your blacklist storage mechanism)
//   }
//   res.clearCookie("token");
//   return res.status(200).json({ message: "User logged out successfully" });
// };

// /**
//  * @name getMe
//  * @description get the current logged in user details.
//  * @access private
//  */
// async function getMe(req, res) {

//     const user = await userModel.findById(req.user.userId)



//     res.status(200).json({
//         message: "User details fetched successfully",
//         user: {
//             id: user._id,
//             username: user.username,
//             email: user.email
//         }
//     })

// }

// export default { registerUser, loginUser, logoutUser, getMe };