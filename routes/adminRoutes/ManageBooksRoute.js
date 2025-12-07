const express = require("express");
const collectionPromise = require("../../config/vectorbd.js");
const Book = require("../../models/Book");
const upload = require("../../config/multer.js")
const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");


router.post("/add-book",authMiddleware,checkRole(["ADMIN"]),upload.single("file"),async(req, res)=>{
    try{
     const {
            bookTitle,
            publisher,
            author,
            quantity,
            description,
            publishDate,
            bookCategory,
            bookDiscount,
            price
        } = req.body;
        const bookImage = req.file.filename;

      let list= bookCategory.split(",")
    .map(s => s.trim())
    .filter(Boolean)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
        const newBook = await Book.create({
            bookTitle,
            publisher,
            author,
            quantity,
            bookImage,
            description,
            publishDate,
            bookCategory:list,
            bookDiscount,
            price,
        });
    console.log(String(newBook._id));
    let vectorStore =await collectionPromise;

    await vectorStore.add({
         ids:[String(newBook._id)],
         documents:[`${bookTitle} by ${author}.${description}. Price:${price}`],
         metadatas:[{
            publisher:publisher, 
            price:price, 
            quantity:quantity, 
            category:bookCategory
         }]
    })
        res.status(201).json({ 
            message: "Book added successfully.", 
            book: newBook 
        });
    }catch(err){
        console.log(err.message)
        res.status(500).json({
            message: "Failed to add book.",
            error: err.message
        });
    }

});

router.post("/delete-book",authMiddleware,checkRole(["ADMIN"]),async(req,res)=>{
    try{
    let bookId = req.query.bookId;
    await Book.findByIdAndUpdate(bookId,{isDelete:true});
    res.status(200).json("delete successfully");
    }catch(err){
        res.status(500).json(err.message)
    }
})

router.post("/update-book", authMiddleware, checkRole(["ADMIN"]), upload.single("file"), async (req, res) => {
    try {
        const {
            bookId,
            bookTitle,
            publisher,
            author,
            quantity,
            description,
            publishDate,
            bookCategory,
            bookDiscount,
            price
        } = req.body;
        console.log(bookId);
        let list= bookCategory.split(",")
        .map(s => s.trim())
        .filter(Boolean)
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase());
        if (!bookId) {
            return res.status(400).json({
                message: "Book ID is required to update the book."
            });
        }
        
        const updateFields = {};
        if (bookTitle) updateFields.bookTitle = bookTitle;
        if (publisher) updateFields.publisher = publisher;
        if (author) updateFields.author = author;
        if (quantity) updateFields.quantity=quantity
        if (description) updateFields.description = description;
        if (publishDate) updateFields.publishDate = publishDate;
        if (bookCategory) updateFields.bookCategory = list;
        if (bookDiscount) updateFields.bookDiscount = bookDiscount;
        if(price) updateFields.price = price;
        if (req.file) {
            updateFields.bookImage = req.file.filename;
        }

        const updatedBook = await Book.findByIdAndUpdate(
            bookId, 
            { $set: updateFields }, 
            { 
                new: true,          
                runValidators: true 
            }
        );
        
        if (!updatedBook) {
            return res.status(404).json({ message: "Book not found." });
        }
        let collection =await collectionPromise;
        await collection.update({ 
            ids:[bookId],
            metadatas:[{
            publisher:publisher, 
            price:price, 
            quantity:quantity, 
            category:bookCategory
         }],
           documents:[`${bookTitle} by ${author}.${description}. Price:${price}`]
        })
        res.status(200).json({
            message: "Book updated successfully.",
            book: updatedBook
        });

    } catch (err) {
        res.status(500).json({
            message: "Failed to update book due to a server or database error.",
            error: err.message
        });
    }
});
router.get("/get-all-book",authMiddleware,checkRole(["ADMIN"]),async (req,res)=>{
    try{
     const books = await Book.find();
     res.status(200).json(books);
    }
    catch(err){
        res.status(500).json(err.message)
    }
})
module.exports = router;