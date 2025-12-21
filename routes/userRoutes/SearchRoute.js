const express = require("express");
const router = express.Router();
const searchController = require("../../controller/userController/SearchController.js")
router.get("/search",searchController.search);
module.exports = router;
