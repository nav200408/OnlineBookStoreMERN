const Mongoose = require('mongoose');
const UserSchema = new Mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
  fullName: String,
  phoneNumber: String,
  email: String,
  userImage: String,

  createdAt: {
    type: Date,
    default: Date.now,
  },

  isActive: {
    type: Boolean,
    default: true,
  },

  userRole: {
    type: String,
    enum: ["ADMIN", "USER"], 
    required: true,
  },

  address:{
    type:String
  }
});

module.exports = Mongoose.model("User", UserSchema);