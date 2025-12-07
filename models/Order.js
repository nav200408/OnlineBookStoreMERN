const Mongoose = require('mongoose');
const { schema } = require('./Wishlist');
const { default: mongoose } = require('mongoose');
const {Schema} = Mongoose;

const OrderSchema = new Schema({
    orderDate:{
        type:Date,
        default:Date.now
    },
    userId:{
        type:Schema.Types.ObjectId
    },
    paymentId:{
        type:Schema.Types.ObjectId
    },
    isHandle:{
        type:String,
        default:"Pending"
    }
})

module.exports = mongoose.model("Order", OrderSchema);