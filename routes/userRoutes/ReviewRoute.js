const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
const reviewController = require("../../controller/userController/ReviewController.js")
router.post("/add-review",authMiddleware,checkRole(["USER","ADMIN"]),reviewController.addReview);
router.get("/get-review-by-bookId",reviewController.getReviewByBookId);
router.delete("/reviews/:reviewId", authMiddleware, checkRole(["USER", "ADMIN"]), reviewController.deleteReview);

module.exports = router;