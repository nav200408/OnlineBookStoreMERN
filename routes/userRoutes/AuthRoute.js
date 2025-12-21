const express = require("express");
const router = express.Router();
const upload = require("../../config/multer.js");
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
const authController = require("../../controller/userController/AuthController.js")
require("dotenv").config();
router.post('/login',authController.login);

router.post("/register",upload.single("file"), authController.register);

router.get("/logout",authMiddleware,checkRole(["ADMIN","USER"]),authController.logout);

router.post("/revoke-token",authMiddleware,checkRole(["ADMIN"]), authController.revokeToken);

router.post("/refresh-token", authController.refreshToken);
module.exports=router;