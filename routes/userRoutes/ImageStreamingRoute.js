const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const imageStreamingController = require("../../controller/userController/ImageStreamingController.js")
router.get("/image", imageStreamingController.image);

module.exports = router;
