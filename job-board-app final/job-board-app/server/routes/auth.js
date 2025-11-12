// // // // server/routes/auth.js
// // // const express = require("express");
// // // const bcrypt = require("bcryptjs");
// // // const jwt = require("jsonwebtoken");
// // // const User = require("../models/User");

// // // const router = express.Router();

// // // // ===================== REGISTER =====================
// // // // ===================== REGISTER =====================
// // // router.post("/register", async (req, res) => {
// // //   try {
// // //     const { name, email, password, role } = req.body;
// // //     console.log("📩 Incoming Register Request:", req.body);

// // //     // Check if user already exists
// // //     const existingUser = await User.findOne({ email });
// // //     if (existingUser) {
// // //       console.log("⚠️ User already exists:", email);
// // //       return res.status(400).json({ message: "User already exists" });
// // //     }

// // //     // Hash password
// // //     const hashedPassword = await bcrypt.hash(password, 10);

// // //     // Create new user
// // //     const newUser = new User({
// // //       name,
// // //       email,
// // //       password: hashedPassword,
// // //       role,
// // //     });

// // //     const savedUser = await newUser.save();
// // //     console.log("✅ User saved to DB:", savedUser);

// // //     res.status(201).json({ message: "User registered successfully" });
// // //   } catch (error) {
// // //     console.error("❌ Register error:", error);
// // //     res.status(500).json({ message: "Something went wrong", error: error.message });
// // //   }
// // // });

// // // // ===================== LOGIN =====================
// // // router.post("/login", async (req, res) => {
// // //   try {
// // //     const { email, password } = req.body;

// // //     // Find user
// // //     const user = await User.findOne({ email });
// // //     if (!user) return res.status(400).json({ message: "Invalid credentials" });

// // //     // Compare password
// // //     const isMatch = await bcrypt.compare(password, user.password);
// // //     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

// // //     // Generate JWT
// // //     const token = jwt.sign(
// // //       { id: user._id, role: user.role },
// // //       process.env.JWT_SECRET || "secret123",
// // //       { expiresIn: "1h" }
// // //     );

// // //     res.json({ token, role: user.role });
// // //   } catch (error) {
// // //     console.error("Login error:", error);
// // //     res.status(500).json({ message: "Something went wrong" });
// // //   }
// // // });

// // // module.exports = router;













// // const express = require("express");
// // const bcrypt = require("bcryptjs");
// // const jwt = require("jsonwebtoken");
// // const User = require("../models/User");
// // const authMiddleware = require("../middleware/authMiddleware");

// // const router = express.Router();

// // // REGISTER
// // router.post("/register", async (req, res) => {
// //   try {
// //     const { name, email, password, role } = req.body;
// //     const existingUser = await User.findOne({ email });
// //     if (existingUser) {
// //       return res.status(400).json({ message: "User already exists" });
// //     }
// //     const hashedPassword = await bcrypt.hash(password, 10);
// //     const newUser = new User({ name, email, password: hashedPassword, role });
// //     const savedUser = await newUser.save();
// //     res.status(201).json({
// //       message: "User registered successfully",
// //       user: { id: savedUser._id, name: savedUser.name, email: savedUser.email, role: savedUser.role },
// //     });
// //   } catch (error) {
// //     res.status(500).json({ message: "Something went wrong", error: error.message });
// //   }
// // });

// // // LOGIN
// // // ===================== LOGIN (without token) =====================
// // router.post("/login", async (req, res) => {
// //   try {
// //     const { email, password } = req.body;

// //     // Find user
// //     const user = await User.findOne({ email });
// //     if (!user) return res.status(400).json({ message: "Invalid credentials" });

// //     // Compare password
// //     const isMatch = await bcrypt.compare(password, user.password);
// //     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

// //     // Instead of sending token, just send user info
// //     res.json({ message: "Login successful", role: user.role, userId: user._id });
// //   } catch (error) {
// //     console.error("Login error:", error);
// //     res.status(500).json({ message: "Something went wrong" });
// //   }
// // });


// // // GET LOGGED-IN USER
// // router.get("/me", authMiddleware, async (req, res) => {
// //   try {
// //     const user = await User.findById(req.user.id).select("-password");
// //     if (!user) return res.status(404).json({ message: "User not found" });
// //     res.json(user); // ✅ includes email, role
// //   } catch (error) {
// //     res.status(500).json({ message: "Something went wrong" });
// //   }
// // });

// // module.exports = router;














// const express = require("express");
// const bcrypt = require("bcryptjs");
// const User = require("../models/User");

// const router = express.Router();

// // ===================== REGISTER =====================
// router.post("/register", async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;
//     console.log("📩 Incoming Register Request:", req.body);

//     // Check if user already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return res.status(400).json({ message: "User already exists" });
//     }

//     // Hash password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create new user
//     const newUser = new User({
//       name,
//       email,
//       password: hashedPassword,
//       role,
//     });

//     const savedUser = await newUser.save();
//     console.log("✅ User saved:", savedUser);

//     res.status(201).json({ message: "User registered successfully" });
//   } catch (error) {
//     console.error("❌ Register error:", error);
//     res.status(500).json({ message: "Something went wrong" });
//   }
// });

// // ===================== LOGIN (NO TOKEN) =====================
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;

//     // Find user
//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "Invalid credentials" });

//     // Compare password
//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

//     // Return user data instead of token
//     res.json({
//       message: "Login successful",
//       role: user.role,
//       userId: user._id,
//       name: user.name,
//       email: user.email,
//     });
//   } catch (error) {
//     console.error("Login error:", error);
//     res.status(500).json({ message: "Something went wrong" });
//   }
// });

// module.exports = router;









// const express = require("express");
// const User = require("../models/User");
// const router = express.Router();

// // ✅ Register
// router.post("/register", async (req, res) => {
//   try {
//     const { name, email, password, role } = req.body;

//     if (!email || !password || !role) {
//       return res.status(400).json({ message: "All fields required" });
//     }

//     const existing = await User.findOne({ email });
//     if (existing) return res.status(400).json({ message: "User already exists" });

//     const newUser = new User({ name, email, password, role });
//     await newUser.save();

//     res.status(201).json(newUser);
//   } catch (err) {
//     console.error("❌ Register error:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// });

// // ✅ Login
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email, password });
//     if (!user) return res.status(400).json({ message: "Invalid credentials" });

//     res.json(user); // 👈 send back full user (with role)
//   } catch (err) {
//     res.status(500).json({ message: "Server error" });
//   }
// });

// module.exports = router;










const express = require("express");
const User = require("../models/User");
const router = express.Router();

// ✅ Register
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ message: "All fields required" });
    }

    // check if user exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "User already exists" });
    }

    const newUser = new User({ name, email, password, role });
    await newUser.save();

    res.status(201).json({
      message: "✅ User registered successfully",
      user: {
        id: newUser._id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (err) {
    console.error("❌ Register error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

// ✅ Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });
    if (!user) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    res.json({
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    });
  } catch (err) {
    console.error("❌ Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
