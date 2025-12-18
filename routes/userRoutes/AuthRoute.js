const express = require("express");
const router = express.Router();
const User = require("../../models/User.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const upload = require("../../config/multer.js")
router.post('/login',async (req, res)=>{
    try{
         const {username, password} = req.body;
         if(!username||!password){
            return res.status(400).json({error:"You must enter username and password"});
         }
         const user = await User.findOne({username: username})
         if(user.isActive == false){
          return res.status(400).json({error:"Your account is lock"});
         }
         if(!user){
            return res.status(400).json({error:"Do not find username"});
         }
         const isMatch = await bcrypt.compare(password, user.password);

         if(!isMatch){
            return res.status(400).json({error:"Password isn't matched"})
         }

         const payload = {
            id: user._id,
            role: user.userRole
         }
          const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: 7200000 });
    if (!token) {
      throw new Error();
    }

    res.status(200).json({
      success: true,
      token: token,
      user: {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        role: user.role
      }
    });
    }
    catch(err){
    res.status(400).json({
      error: err.message
    });
    }
})

router.post("/register",upload.single("file"), async (req,res)=>{
    try{
    let {username, password, fullName, phoneNumber, email}= req.body;
    let image = req.file.filename;
    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = await User.create({
      username,
      password: hashedPassword,
      fullName,
      phoneNumber,
      email,
      userImage:image,
      userRole:"USER"
    })
   res.status(201).json({message:"create user sucessfully", user: newUser});
} catch(err){
    res.status(400).json({error:err.message});
}
})

router.get("/test",(req,res)=>{
  
})

module.exports=router;