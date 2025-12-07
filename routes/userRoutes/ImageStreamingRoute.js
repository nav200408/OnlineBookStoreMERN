const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();

router.get("/image", (req, res) => {
  const filename = req.query.filename;
  const filePath = path.join(__dirname, "../../uploads/userImage", filename);
  console.log(filename);
  if (!fs.existsSync(filePath)) {
    return res.status(404).json({ message: "Image not found" });
  }

  const ext = path.extname(filename).toLowerCase();
  const contentType = ext === ".png" ? "image/png" :
                      ext === ".jpg" || ext === ".jpeg" ? "image/jpeg" :
                      ext === ".gif" ? "image/gif" :
                      "application/octet-stream";

  res.setHeader("Content-Type", contentType);

  const readStream = fs.createReadStream(filePath);
  readStream.pipe(res);
});

module.exports = router;
