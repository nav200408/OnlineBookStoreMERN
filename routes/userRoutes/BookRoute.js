const express = require("express");
const router = express.Router();
const bookController = require("../../controller/userController/BookController.js")

router.get("/get-all-books",bookController.getAllBook)

router.get("/get-best-review",bookController.getBestReview);

router.get("/get-best-discount",bookController.getBestDiscount);
router.get("/get-book-by-id",bookController.getBookById)

router.get("/get-by-category",bookController.getByCategory);

router.get("/find-books-by-category",bookController.findBooksByCategory)
module.exports= router