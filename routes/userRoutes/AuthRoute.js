const express = require("express");
const router = express.Router();
const User = require("../../models/User.js");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const upload = require("../../config/multer.js")
const RefreshToken = require("../../models/RefeshToken.js")
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
require("dotenv").config();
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
          const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" });
          const refreshToken = jwt.sign(payload,process.env.JWT_SECRET,{expiresIn:"1d"})
    if (!token||!refreshToken) {
      throw new Error();
    }
    RefreshToken.insertOne({userId:user._id, RefreshToken:refreshToken});
    res.status(200).json({
      success: true,
      token: token,
      refreshToken: refreshToken,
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

router.get("/logout",authMiddleware,checkRole(["ADMIN","USER"]),async (req,res)=>{
  try{
  let userId = req.user.id;
  await RefreshToken.deleteMany({userId:userId});
  }catch(err){
    res.status(500).json(err.message);
  }

});

router.post("/revoke-token",authMiddleware,checkRole(["ADMIN"]), async (req,res)=>{
  let refreshToken = req.body.refreshToken;
  let token = RefreshToken.find({RefreshToken:refreshToken});
  if(token){
    await RefreshToken.deleteOne({RefreshToken:refreshToken});
    res.status(200).json("revoke-token successfully");
    return
  }
  else{
    res.status(200).json("can't not find refresh token")
  }
})

router.post("/refresh-token", async (req,res)=>{
  let refreshToken = req.body.refreshToken;
  let token = await RefreshToken.find({RefreshToken:refreshToken});
  const verified = jwt.verify(refreshToken, process.env.JWT_SECRET);
  let userId = verified.id;
  let role= verified.role;
  if(token){
    const payload = {
            id:userId,
            role: role
         }
    let newAccessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "15m" })
    res.status(200).json({
      newAccessToken:newAccessToken
    });
    return
  }
  else{
    res.status(400).json("can't not find refresh token");
  }
})
module.exports=router;