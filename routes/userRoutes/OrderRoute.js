const express= require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
const orderController = require("../../controller/userController/OrderController.js")

router.post("/add-to-order", authMiddleware, checkRole(["USER","ADMIN"]),orderController.addToOrder)

router.get("/my-order",authMiddleware, checkRole(["USER","ADMIN"]),orderController.myOrder);
module.exports = router;