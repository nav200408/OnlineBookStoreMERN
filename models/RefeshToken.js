const Mongoose = require('mongoose');
const {Schema} = Mongoose

const RefreshTokenSchema = new Schema({
    userId:{
        type:Schema.Types.ObjectId
    },
    RefreshToken:{
        type:String
    }
});

module.exports = Mongoose.model("RefreshToken",RefreshTokenSchema);