const User = require('../models/user');
const Session = require('../models/session');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.createDesign = (req, res) => {
    console.log(req.userId);
    console.log(req.body)
    res.status(201).json("Created");
}