const jwt = require("jsonwebtoken");
const User = require("../models/database");
const secret = process.env.JWT_SECRET;


exports.adminlogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    //   email
    const admin = await User.adminfindByEmail(email);
    if (!admin) {
      return res.status(404).json({ error: "Admin email not found" });
    }

    // passwords 
    if (admin.password !== password) {
      return res.status(401).json({ error: "Invalid password" });
    }

    // token
    const encryptdata = { id: admin.id, username: admin.email };
    const token = jwt.sign(encryptdata, secret, { expiresIn: "5m" });

    return res.json({ message: "Admin login success", token });
  } catch (err) {
    console.error("Admin login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
};