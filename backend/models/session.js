const mongoose = require('mongoose');
const user = require('./user');
const Schema = mongoose.Schema;

const SessionSchema = new Schema({
  userId: {
    ref: user,
    type: String,
    required: true
  },
  token: {
    type: String,
    required: true
  },
}, { timestamps: true });

module.exports = mongoose.model('Session', SessionSchema);


