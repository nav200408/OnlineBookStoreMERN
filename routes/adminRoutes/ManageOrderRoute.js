const express = require("express");
const collectionPromise = require("../../config/vectorbd.js");
const Book = require("../../models/Book");
const upload = require("../../config/multer.js")
const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
const Payment = require("../../models/Payment.js");
const Order = require("../../models/Order.js");
const User = require("../../models/User.js");

router.get("/get-all-orders",authMiddleware,checkRole(["ADMIN"]),async(req,res)=>{
    let handle = "Pending";
    if(req.query.handle){
        handle = req.query.handle;
    }
    let orders = await Order.find({isHandle:handle});
    console.log(orders)
        let payments =[];
        let users =[]
        for(let i =0; i<orders.length;i++){
        let payment =await Payment.findById(orders[i].paymentId);
        payments.push(payment);
        let user = await User.findById(orders[i].userId);
        users.push(user);
        }
        let books = [];
        let quantities = []
        for(let i =0; i<payments.length;i++){
        let book = await Book.findById(payments[i].orderInfo.books[0]);
        books.push(book);
        quantities.push(payments[i].orderInfo.quantity[0]);
        }
        res.status(200).json({
            "orders":orders,
            "payment":payments,
            "books":books,
            "quantities":quantities,
            "users":users
        })
});

router.get("/update-status",authMiddleware,checkRole(["ADMIN"]), async (req,res)=>{
    try{
    let orderId = req.query.id;
    let status = req.query.status;
    await Order.findByIdAndUpdate(orderId,{isHandle:status});
    res.status(200).json({
        message:"update successfully"
    });
}catch(err){
    res.status(500).json({
        message:err.message
    })
}

})
module.exports = router;