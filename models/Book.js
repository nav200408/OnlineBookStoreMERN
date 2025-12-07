const Mongoose = require('mongoose');
const {Schema} = Mongoose

const BookSchema = new Schema({
    bookId:{
        type:Schema.Types.ObjectId
    },
    bookTitle:{
        type:String
    },
    publisher:{
        type:String
    },
    author:{
        type:String
    },
    quantity:{
        type: Number
    },
    bookImage:{
        type: String
    },
    description:{
        type:String
    },
    publishDate:{
        type:Date
    },
    createdAt:{
        type:Date,
        default:Date.now
    },
    bookCategory:{
        type:[],
    },
    bookDiscount:{
        type:Number
    },
    price:{
        type:Number
    },
    isDelete:{
        type:Boolean,
        default:false
    } 

})

module.exports = Mongoose.model('Book', BookSchema);