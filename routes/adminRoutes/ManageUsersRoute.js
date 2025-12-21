const express = require("express");

const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
const manageUserController = require("../../controller/adminController/ManageUserController.js")

router.get("/get-all-users",authMiddleware,checkRole(["ADMIN"]),manageUserController.getAllUser);

router.get("/active-or-inactive-user",authMiddleware,checkRole(["ADMIN"]),manageUserController.inActiveOrActiveUser)

module.exports = router