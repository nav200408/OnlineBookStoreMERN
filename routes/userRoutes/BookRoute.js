const express = require("express");
const router = express.Router();
const Book = require("../../models/Book.js")
const Review = require("../../models/Review.js")

router.get("/get-all-books",async (req,res)=>{
    try {
        let { page = 1, limit = 10 } = req.query;

        page = Number(page);
        limit = Number(limit);

        const skip = (page - 1) * limit;

        const books = await Book.find({isDelete: { $ne: true }})
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 });

        const total = await Book.countDocuments();

        res.json({
            code: 200,
            message: "Success",
            data: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                books
            }
        });

    } catch (error) {
        res.status(500).json({ code: 500, message: error.message });
    }
})

router.get("/get-best-review",async (req,res)=>{
    try{
    let { page = 1, limit = 10 } = req.query;

        page = Number(page);
        limit = Number(limit);

        const skip = (page - 1) * limit;
    //  const books = await Review.aggregate([
    //     {
    //         $group: {
    //             _id: "$bookId",
    //             averageRating: { $avg: "$ratings" },
    //             totalReviews: { $sum: 1 }
    //         }
    //     },
    //     {
    //         $sort: { averageRating: -1 } 
    //     },
    //     {
    //         $skip: skip
    //     },
    //     {
    //         $limit: limit
    //     },
    //     {
    //         $lookup: {
    //             from: "books",
    //             localField: "_id",
    //             foreignField: "_id",
    //             as: "book"
    //         }
    //     },
    //     {
    //         $unwind: "$book"
    //     }
    // ]);

    const books = await Review.aggregate([
    {
        $lookup: {
            from: "books",
            localField: "bookId",
            foreignField: "_id",
            as: "bookDetails",
            pipeline: [
                { $match: { isDelete: { $ne: true } } }
            ]
        }
    },
    {
        $match: { "bookDetails": { $ne: [] } }
    },
    {
        $group: {
            _id: "$bookId",
            averageRating: { $avg: "$ratings" },
            totalReviews: { $sum: 1 },
            book: { $first: { $arrayElemAt: ["$bookDetails", 0] } }
        }
    },
    {
        $sort: { averageRating: -1 } 
    },
    {
        $skip: skip
    },
    {
        $limit: limit
    },
]);
    const total = await Book.countDocuments();
    res.status(200).json({
            message: "Success",
            data: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                books
            }}
        )
    }catch(err){
        res.status(500).json({"message":err.message})
    }
});

router.get("/get-best-discount",async (req,res)=>{
try{
let { page = 1, limit = 10 } = req.query;
        page = Number(page);
        limit = Number(limit);
        const skip = (page - 1) * limit;
        const books = await Book.find({isDelete: { $ne: true }})
            .sort({ bookDiscount: -1 }) 
            .skip(skip)
            .limit(limit);

        const total = await Book.countDocuments();
        res.json({
            code: 200,
            message: "Success",
            data: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                books
            }
        });
}catch(err){
 res.status(500).json({
            code: 500
        });
}
})
router.get("/get-book-by-id",async (req,res)=>{
    try{
    const id = req.query.id;
    const books = await Book.findById(id).lean();
    res.status(200).json(books);
    }catch(err){
     res.status(500).json({"message":err.message})
    }
})

router.get("/get-by-category",async (req,res)=>{
    try{
        let { page = 1, limit = 10 } = req.query;
        page = Number(page);
        limit = Number(limit);
        const skip = (page - 1) * limit;
        const category = req.query.category;
        let books = await Book.find({bookCategory:category,isDelete: { $ne: true }}).sort({createdAt:-1}).skip(skip).limit(limit);
        const total = await Book.countDocuments();
        res.json({
            code: 200,
            message: "Success",
            data: {
                page,
                limit,
                total,
                totalPages: Math.ceil(total / limit),
                books
            }
        });
    }catch(err){
        res.status(500).json({
            message:err.message
        })
    }
});

router.get("/find-books-by-category",async (req,res)=>{
    let category = req.query.category;
let books = Book.find({
    bookCategory: category,
    isDelete: { $ne: true }
})
res.status(200).json(books)
})
module.exports= router