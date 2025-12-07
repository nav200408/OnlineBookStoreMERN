const collectionPromise = require("../../config/vectorbd.js");
const DefaultEmbeddingFunction = require("@chroma-core/default-embed");
const Book = require("../../models/Book.js")
const express = require("express");
const router = express.Router();
router.get("/search",async (req,res)=>{
    console.log("enter...")
    let keyword = req.query.keyword;
    let collection =await collectionPromise;
    console.log("vượt qua collectionPromise");
    let results = await collection.query({
      queryTexts:[keyword],
      nResults:10
    });
    let books= [];
    let bookIds = results.ids[0]
    for (let i =0;i<bookIds.length;i++){
     let book = await Book.findOne({
            _id: bookIds[i],
            isDelete: false     
        });

        if (book) books.push(book);
    }
    
    res.status(200).json(books);
});
module.exports = router;
