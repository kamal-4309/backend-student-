const express = require("express");
const router = express.Router();
const studentform = require("../controllers/home");
const admin = require("../controllers/adminController");
const student = require("../controllers/studentController");
const studentportal = require("../controllers/studentportal")
const { checktoken } = require("../middleware/first");

//   upload photo
const upload = require("../middleware/upload");
router.get("/gender", student.GetGenderOptions);
router.get("/course", student.GetCourseOptions);
router.get("/degree", student.GetDegreeOptions);


router.post("/login/student", studentform.studentlogin);
router.post("/admissionform", upload.single("photo"), student.admissionform);

router.post("/login/admin", admin.adminlogin);
router.get("/dashboard", student.Getstudentdata);


router.post("/studentportal",studentportal.studentlogin)
router.get("/studentprofile", checktoken, studentportal.getProfile);


module.exports = router;
