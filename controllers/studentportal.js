const User = require("../models/database");
const secret = process.env.JWT_SECRET;
const jwt = require("jsonwebtoken");

exports.studentlogin = async (req, res) => {
  try {
    const { email, password } = req.body;
    const student = await User.studentfindByEmail(email);

    if (!student) {
      return res.status(404).json({ error: "Student email not found" });
    }

    if (student.password !== password) {
      return res.status(401).json({ error: "Invalid password" });
    }


    const encryptdata = { id: student.id, email: student.email };
    const token = jwt.sign(encryptdata, secret, { expiresIn: "10m" });

  
    res.json({
      message: "Student login success",
      token
    })}
    
  catch (err) {
    console.error("student login error:", err);
    res.status(500).json({ error: "Login failed" });
  }
};



exports.getProfile = async (req, res) => {
  try {

    const student = await User.studentfindById(req.userId); 
    
    if (!student) 
  return res.status(404).json({ error: "Student email not found" });

    res.json({
      first_name: student.first_name,
      last_name: student.last_name,
      email: student.email,
      photo_path: student.photo_path,
      course: student.course,
      degree: student.degree,
      age:student.age,
      contact:student.contact

    });
  } 
  catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch student details" });
  }
};

