const jwt = require("jsonwebtoken");
const secret = process.env.JWT_SECRET;


exports.checktoken = (req, res, next)=>{
    
const authheaders = req.headers['authorization']

const token =authheaders && authheaders.split(' ')[1]


    if (!token) 
        return res.status(401).json({error:"denied"})

    jwt.verify(token,secret,(err,decoded)=>{
        if(err)
            return res.status(401).json({error:"token wrong"})

        req.userId = decoded.id;
        next()
    })
    } 
