const mongoose = require('mongoose');

const accountSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  name: {
    type: String,
    required: [true, 'Account name is required'],
    trim: true,
  },
  type: {
    type: String,
    enum: ['checking', 'savings', 'credit card', 'investment', 'cash', 'loan', 'other'],
    default: 'checking',
  },
  balance: {
    type: Number,
    required: [true, 'Balance is required'],
    default: 0,
  },
  bank: {
    type: String,
    trim: true,
  },
}, { timestamps: true });

module.exports = mongoose.model('Account', accountSchema);
