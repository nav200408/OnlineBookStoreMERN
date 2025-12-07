const Mongoose = require('mongoose');
const {Schema} = Mongoose

const ReviewSchema = new Schema({
    reviewId:{
        type: Schema.Types.ObjectId
    },
    ratings:{
        type:Number
    },
    comment:{
        type:String
    },
    createdAt:{
        type: Date,
        default:Date.now
    },
    userId:{
        type: Schema.Types.ObjectId
    }, 
    bookId:{
        type:Schema.Types.ObjectId
    }
})
module.exports = Mongoose.model("Review", ReviewSchema);