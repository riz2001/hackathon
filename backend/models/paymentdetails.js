// models/PaymentTransaction.js
const mongoose = require('mongoose');

const paymentTransactionSchema = new mongoose.Schema({
  requestId: { type: mongoose.Schema.Types.ObjectId, ref: 'Request', required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  amount: { type: Number, required: true },
  status: {
    type: String,
    enum: ['initiated', 'success', 'failed', 'refunded'],
    default: 'initiated'
  },
  gatewayResponse: {
    transactionId: String,
    gateway: String,
    raw: mongoose.Schema.Types.Mixed // full JSON from gateway
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

paymentTransactionSchema.pre('save', function (next) {
  this.updatedAt = new Date();
  next();
});

module.exports = mongoose.model('PaymentTransaction', paymentTransactionSchema);

