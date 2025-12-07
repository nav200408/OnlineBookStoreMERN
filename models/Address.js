const Mongoose = require('mongoose');
const {Schema} = Mongoose

const AddressSchema = new Schema({
    addressId:{
        type:Schema.Types.ObjectId
    },
    user:{
        type:Schema.Types.ObjectId,
        ref:"User"
    },
    city:{
        type:String
    },
    district:{
        type:String
    },
    address:{
        type:String
    },
    updated: Date,
    createdAt:{
        type: Date,
        default:Date.now
    }
});

module.exports = Mongoose.model("Address",AddressSchema)
