const express = require("express");
const User = require("../../models/User.js")
const Book = require("../../models/Book");
const upload = require("../../config/multer.js")
const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");

router.get("/get-all-users",authMiddleware,checkRole(["Admin"]),async(req,res)=>{
    try{
     let users = await User.find();
     res.status(200).json(users);
    }catch(err){
        res.status(500).json(err.message);
    }
});

router.get("/active-or-inactive-user",authMiddleware,checkRole(["Admin"]),async(req,res)=>{
    try{
    let userId = req.query.userId;
    await User.findByIdAndUpdate(
            userId,
            [ 
                { 
                    $set: { 
                        isActive: { 
                            $not: "$isActive"
                        } 
                    } 
                } 
            ],
            { new: true }
        );
    res.status(200).json("update successfully")
    }catch(err){
        res.status(500).json(err.message);
    }
})