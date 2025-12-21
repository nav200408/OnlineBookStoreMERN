const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
const cartController = require("../../controller/userController/CartController.js")
router.get("/my-cart", authMiddleware, checkRole(["USER","ADMIN"]), cartController.myCart);

router.post("/add-cart",authMiddleware, checkRole(["USER","ADMIN"]),cartController.addCart);

router.post("/update-quantity",authMiddleware, checkRole(["USER","ADMIN"]),cartController.updateQuantity);

router.post("/delete-item",authMiddleware, checkRole(["USER","ADMIN"]),cartController.deleteItem);
module.exports = router;