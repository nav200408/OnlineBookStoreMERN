const Order = require("../../models/Order");
const Book = require("../../models/Book");
const Payment = require("../../models/Payment.js");

const addToOrder = async (req,res)=>{
    try{
     let{bookId,quantity,paymentId}= req.body;
     const userId = req.user.id
     if (!bookId || !quantity || quantity < 1) {
            return res.status(400).json({ message: "Book ID and quantity are required" });
        }
    const totalPrice = (book.price || 0) * quantity;
    const newOrder = new Order({
            quantity,
            orderDate: new Date(),
            totalPrice,
            userId,
            bookId,
            paymentId: paymentId 
        });
        await newOrder.save();

        res.status(201).json({ message: "Order created successfully", order: newOrder });
    }catch(err){
        res.status(500).json({
            "message":err.message
        })
    }
}

const myOrder = async (req,res)=>{
    try{
    const userId = req.user.id;
    console.log(userId);
    let orders = await Order.find({userId:userId});
    let payments =[];
    for(let i =0; i<orders.length;i++){
    let payment =await Payment.findById(orders[i].paymentId);
    payments.push(payment);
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
        "quantities":quantities
    })
}
catch(err){
    res.status(500).json({
        "message":err.message
    })
}
}

module.exports ={myOrder,addToOrder}