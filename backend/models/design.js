const mongoose = require('mongoose');
const user = require('./user');
const Schema = mongoose.Schema;

const DesignSchema = new Schema({
  userId: {
    ref: user,
    type: String,
    required: true
  },
  name: {
    type: String,
    required: true
  },
  xml: {
    type: String,
    required: true
  },
}, { timestamps: true });

module.exports = mongoose.model('Design', DesignSchema);


