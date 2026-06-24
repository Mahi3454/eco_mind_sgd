const mongoose = require('mongoose')

const footprintSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  total: { type: Number, required: true },
  transport: { type: Number, default: 0 },
  home: { type: Number, default: 0 },
  diet: { type: Number, default: 0 },
  shopping: { type: Number, default: 0 },
  breakdown: [{
    name: String,
    value: Number,
    color: String,
  }],
  rawData: { type: mongoose.Schema.Types.Mixed },
}, { timestamps: true })

module.exports = mongoose.model('Footprint', footprintSchema)
