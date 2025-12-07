
const Mongoose = require('mongoose');
const {Schema} = Mongoose;

const CartSchema = new Schema({
   cartId:{
    type: Schema.Types.ObjectId
   },
   quantity:{
    type:Number
   },
   totalPrice:{
    type: Number
   },
   userId:{
    type: Schema.Types.ObjectId,
   },
   bookId:{
    type: Schema.Types.ObjectId
   }

})
module.exports = Mongoose.model("Cart", CartSchema)