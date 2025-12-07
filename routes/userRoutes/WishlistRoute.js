const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
const Wishlist = require("../../models/Wishlist.js");
const Book = require("../../models/Book.js");
router.get("/",authMiddleware,checkRole(["USER","ADMIN"]),async (req,res)=>{
    try{
       let user = req.user.id;
       let wishList=await Wishlist.find({user:user});
       let books=[];
       for(let i =0; i<wishList.length;i++){
        let book = await Book.findById(wishList[i].book);
        if(book&&book.isDelete==false){
        books.push(book);
        }
       } 
       res.status(200).json(books);
    }catch(err){
        res.status(500).json({
            message:err.message
        })
    }
})

router.post("/add-to-wishlist",authMiddleware,checkRole(["USER","ADMIN"]),async (req,res)=>{
    try{
    let user = req.user.id;
    let bookId = req.query.bookId;
    await Wishlist.create({
        book:bookId,
        user:user
    });

    res.status(200).json({
        message:"add to wishlist sucessful"
    })

} catch(err){
   res.status(500).json({
    message:err.message
   })
}
})

router.post("/delete-wishlist",authMiddleware,checkRole(["USER","ADMIN"]),async (req,res)=>{
    try{
     let userId = req.user.id;
     let bookId = req.query.bookId;
     await Wishlist.findOneAndDelete({
        user:userId,
        book:bookId
     })
     res.status(200).json("delete sucessfully")
    }catch(err){
     res.status(500).json({
        message:err.message
     })
    }
})

module.exports = router;