const Review = require("../../models/Review");

const addReview = async (req,res)=>{
    try{
    let bookId = req.body.bookId;
    let userId = req.user.id;
    let content = req.body.content;
    let score = req.body.score;

    await Review.create({
        bookId:bookId,
        comment: content,
        ratings:score,
        userId:userId
    });

    res.status(200).json("add sucessfully");
}catch(err){
    res.status(500).json({
        message:err.message
    })
}

}

const getReviewByBookId = async(req,res)=>{
try{
   let bookId = req.query.bookId;
   let reviews = await Review.find({
        bookId:bookId
    });
    res.status(200).json(reviews);
}catch(err){
    res.status(500).json(err.message);
}
}

const deleteReview = async (req, res) => {
    try {
        const reviewId = req.params.reviewId;
        const userId = req.user.id;

        const review = await Review.findById(reviewId);
        if (!review) {
            return res.status(404).json({ message: "Review not found." });
        }
        if (review.userId.toString() !== userId) {
            return res.status(403).json({ message: "Forbidden: You can only delete your own reviews." });
        }
        
        await Review.findByIdAndDelete(reviewId);

        res.status(200).json({ message: "Review deleted successfully." });
    } catch (err) {
        console.error("Error deleting review:", err);
        res.status(500).json({ message: "Internal Server Error", error: err.message });
    }
}

module.exports ={addReview,getReviewByBookId,deleteReview}