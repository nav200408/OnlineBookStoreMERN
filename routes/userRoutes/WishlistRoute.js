const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");

const wishlistController = require("../../controller/userController/WishlistController.js");
router.get("/",authMiddleware,checkRole(["USER","ADMIN"]),wishlistController.getWishlist);

router.post("/add-to-wishlist",authMiddleware,checkRole(["USER","ADMIN"]),wishlistController.addToWishlist);

router.post("/delete-wishlist",authMiddleware,checkRole(["USER","ADMIN"]),wishlistController.deleteWishlist);

module.exports = router;