const Mongoose = require('mongoose');
const PaymentSchema = new Mongoose.Schema({
  paymentMethod: {
    type: String,
    enum: ["COD", "VNPAY"],
    required: true,
  },
  paymentStatus: {
    type: String,
    enum: ["SUCCESS", "FAILED"], 
  },
  paymentAmount: {
    type: Number,
    required: true,
  },
  orderInfo: {
    type: {},
  },
  payDate: {
    type: Date,
    default:Date.now()
  }
}, {
  timestamps: true
});

module.exports = Mongoose.model("Payment", PaymentSchema);