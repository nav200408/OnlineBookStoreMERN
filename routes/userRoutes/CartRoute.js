const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Cart = require("../../models/Cart.js");
const Book = require("../../models/Book.js")
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
router.get("/my-cart", authMiddleware, checkRole(["USER","ADMIN"]), async (req, res) => {
  try {
    const userId = req.user.id;
    console.log(userId);
    const carts = await Cart.find({ userId: userId });
    console.log(carts)
    let cartWithBooks = [];
    for (let cartItem of carts) {

      const book = await Book.findById(cartItem.bookId);

      if (book && book.isDelete == false) {
        cartWithBooks.push({
          cartId: cartItem._id,
          quantity: cartItem.quantity,
          book: book
        });
      }
    }

    res.status(200).json(cartWithBooks);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

router.post("/add-cart",authMiddleware, checkRole(["USER","ADMIN"]),async (req,res)=>{
 try {
        let userId = req.user.id;
        let bookId = req.body.bookId;
        let quantity = req.body.quantity;

        let book = await Book.findById(bookId);
        if (!book || book.isDelete != false) {
            return res.status(404).json({ message: "Book not found" });
        }

        // Check if the cart already has this book
        let cartItem = await Cart.findOne({ userId, bookId: bookId });

        if (cartItem) {
            cartItem.quantity += quantity;
            cartItem.totalPrice = cartItem.quantity * (book.price || 0);
            await cartItem.save();
            return res.status(200).json({ message: "Cart updated", cartItem });
        } else {
            const newCartItem = new Cart({
                quantity: quantity,
                totalPrice: quantity * (book.price || 0),
                userId: userId,
                bookId: bookId
            });
            await newCartItem.save();
            return res.status(201).json({ message: "Book added to cart", newCartItem });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: err.message });
    }

});

router.post("/update-quantity",authMiddleware, checkRole(["USER","ADMIN"]),async (req,res)=>{
 try {
    const userId = req.user.id;
    const cartId = req.query.cartId; 
    const newQuantity = req.query.quantity; 

    if (!cartId || !newQuantity || newQuantity < 1) {
      return res.status(400).json({ message: "Invalid cartId or quantity" });
    }

    const cartItem = await Cart.findOne({ _id: cartId, userId: userId });
    console.log(cartItem)
    if (!cartItem) {
      return res.status(500).json({ message: "Cart item not found" });
    }

   
    const book = await Book.findById(cartItem.bookId);
    if (!book) {
      return res.status(404).json({ message: "Book not found" });
    }

    cartItem.quantity = newQuantity;
    cartItem.totalPrice = newQuantity * (book.price || 0); 

    await cartItem.save();

    res.status(200).json({ message: "Cart quantity updated", cartItem });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }

});

router.post("/delete-item",authMiddleware, checkRole(["USER","ADMIN"]),async (req,res)=>{
     try {
    const userId = req.user.id;
    const cartId = req.query.cartId;

    if (!cartId) {
      console.log("hello2")
      return res.status(400).json({ message: "cartId is required" });
    }
    const deleted = await Cart.findOneAndDelete({ _id: cartId, userId: userId });

    if (!deleted) {
      return res.status(404).json({ message: "Cart item not found or does not belong to you" });
    }

    res.status(200).json({ message: "Cart item deleted successfully", deleted });
  } catch (err) {
    console.error("hello");
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;