const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/database");

const secret = process.env.JWT_SECRET;
const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS);


// login

exports.studentlogin = async(req,res)=>{


try{
const {email,password} = req.body

const user =await User.findByEmail(email)

if (!user) 
return res.status(404).json({ error: "User not found" });

// check password 
const matchpassowrd = await bcrypt.compare(password,user.password)
                                                                                                              
if(!matchpassowrd){
return res.status(401).json({error: "invalid password"})
}

// token 
const encryptdata = {id:user.id, username: user.username}
const token = jwt.sign (encryptdata,secret,{expiresIn:"5m"})
return res.json({message:"login success",token})

} 
catch (err) {
res.status(401).json({ error: "Login failed" });
            
}
}
