const User = require("../models//database");




exports.admissionform = async(req,res)=> {
  try {
    const {
      first_name,last_name,age,dob,parent_name,email,contact,gender,course,degree
    } = req.body;

    // take upload photo path
    const photoPath = req.file ? `/uploads/${req.file.filename}` : null;

  const result = await User.formsubmit(
  first_name,last_name,age,dob,parent_name,email,contact,gender,course,degree, photoPath
);

res.json({ msg: "form submitted",result});

  } catch(err) {
    if(err.code === 'ER_DUP_ENTRY') {
      if(err.sqlMessage.includes('email')) 
      return res.status(409).json({ error:"email already exists" });
      else if(err.sqlMessage.includes('phone'))
       return res.status(409).json({ error:"phone already exists" });

      return res.status(400).json({ error:"duplicate entry" });
    }
    return res.status(500).json({ error: "Form submission failed" });
  }
}


exports.GetGenderOptions = async (req,res)=>{

  try{

    const Gender = await User.getgender()

  res.json({Gender})
  }
  catch(err){
    console.error("error fetching on gender options:",err)
    res.status(500).json({error:"failed to fetch gender option"})
  }

} 



exports.GetCourseOptions = async (req,res)=>{

  try{

    const Course = await User.getcourse()

  res.json({Course})
  }
  catch(err){
    console.error("error fetching on course options:",err)
    res.status(500).json({error:"failed to fetch course option"})
  }

} 



exports.GetDegreeOptions = async (req,res)=>{

  try{

    const Degree = await User.getdegree()

  res.json({Degree})
  }
  catch(err){
    console.error("error fetching on degree options:",err)
    res.status(500).json({error:"failed to fetch degree option"})
  }

} 



// Get data
exports.Getstudentdata = async (req, res) => {
  try {
    const users = await User.getalldata();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: "Failed to get data" });
  }
};