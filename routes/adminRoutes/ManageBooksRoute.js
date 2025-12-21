const express = require("express");

const upload = require("../../config/multer.js")
const router = express.Router();
const authMiddleware = require("../../middleware/Authentication.js");
const checkRole = require("../../middleware/Authorization.js");
const manageBookController = require("../../controller/adminController/ManageBookController.js")

router.post("/add-book",authMiddleware,checkRole(["ADMIN"]),upload.single("file"),manageBookController.addBook);

router.post("/delete-book",authMiddleware,checkRole(["ADMIN"]),manageBookController.deleteBook);

router.post("/update-book", authMiddleware, checkRole(["ADMIN"]), upload.single("file"), manageBookController.updateBook);
router.get("/get-all-book",authMiddleware,checkRole(["ADMIN"]),manageBookController.getAllBook);
module.exports = router;