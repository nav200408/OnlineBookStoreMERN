const express = require("express");
const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
const upload = require("../../config/multer.js");
const userController = require("../../controller/userController/UserController.js")
router.get("/get-user-by-id",authMiddleware,checkRole(["ADMIN","USER"]),userController.getUserById);
router.post("/update-user",authMiddleware,checkRole(["ADMIN","USER"]),upload.single("file"), userController.updateUser)

module.exports = router;

