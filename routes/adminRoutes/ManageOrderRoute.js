const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");;
const manageOrderController = require("../../controller/adminController/ManageOrderController.js")

router.get("/get-all-orders",authMiddleware,checkRole(["ADMIN"]),manageOrderController.getAllOrders);

router.get("/update-status",authMiddleware,checkRole(["ADMIN"]),manageOrderController.updateStatus)
module.exports = router;