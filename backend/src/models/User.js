const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  name: { type: String, default: 'Trader' },
  email: { type: String, required: true, unique: true },
  passwordHash: { type: String },
  watchlist: [{ symbol: String, name: String, tags: [String], createdAt: Date }],
  portfolio: [{
    symbol: String,
    name: String,
    quantity: Number,
    buyPrice: Number,
    sector: String,
    updatedAt: Date
  }],
  alerts: [{ symbol: String, target: Number, type: String, enabled: Boolean }]
}, { timestamps: true });
module.exports = mongoose.model('User', userSchema);
