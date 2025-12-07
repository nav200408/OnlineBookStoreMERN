const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Cart = require("../../models/Cart.js");
const Book = require("../../models/Book.js");
const User = require("../../models/User.js")
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
const upload = require("../../config/multer.js")
router.get("/get-user-by-id",authMiddleware,checkRole(["ADMIN","USER"]),async (req,res)=>{
try{
let userId = req.user.id;
let user = await User.findById(userId);
res.status(200).json(user);
}catch(err){
res.status(500).json(err.message);
}
});
router.post("/update-user",authMiddleware,checkRole(["ADMIN","USER"]),upload.single("file"), async (req,res)=>{
    try{
        let userId = req.user.id;
        console.log(req.body)
        let {
           username,
           fullName,
           phoneNumber,
           email,
        } = req.body;
        let updateData ={
            username:username,
            fullName:fullName,
            phoneNumber:phoneNumber,
            email:email,
        }
        if(req.file){
        let file = req.file.filename
        updateData.userImage=file;
        }
        let user = await User.findByIdAndUpdate(userId,updateData,{ new: true });
        res.status(200).json(user);
    }catch(err){
        return res.status(500).json(err.message);
    }
})

module.exports = router;

