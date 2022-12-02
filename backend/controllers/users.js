const User = require('../models/user');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.getUsers = (req, res) => {
    User.find((error, data) => {
        if (error) {
            return next("Unable to retrieve");
        } else {
            res.json(data);
        }
    });
}

