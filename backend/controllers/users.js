const User = require('../models/user');
const Session = require('../models/session');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.getUsers = async (req, res) => {
    User.find({_id: {$nin: [req.userId]}}, (error, data) => {
        if (error) {
            return next("Unable to retrieve");
        } else {
            res.json(data);
        }
    });
}

exports.createUser = async (req, res, next) => {
    const username = req.body.username;
    const email = req.body.email;
    const password = req.body.password;
    const userExists = await User.findOne({ email })
       
    if(userExists){
    console.log('Account already exists');
    return res.status(200).json({ message: 'Exists' });
    }
    bcrypt
        .hash(password, 12)
        .then(hashedpassword => {
            const user = new User({
                username: username,
                email: email,
                password: hashedpassword
            });
            return user.save();
        })
        .then(result => {
            res.status(201).json({ message: 'User created' });
        })
        .catch(err => {
            res.status(201).json({ message: 'User Exists' });
        });
};


exports.loginUser = async (req, res, next) => {
    console.log(req.body);
    const email = req.body.email;
    const password = req.body.password;
    let loadedUser;
    User.findOne({ email })
        .then(user => {
            if (!user) {
                console.log('User does not exist');
                const error = new Error('A user with this email could not be found');
                error.statusCode = 401;
                throw error;
            }
            loadedUser = user;
            return bcrypt.compare(password, user.password);
        })
        .then(isEqual => {
            if (!isEqual) {
                console.log('Wrong password');
                const error = new Error('Wrong Password');
                error.statusCode = 401;
                throw error;
            }
            const token = jwt.sign({
                email: loadedUser.email,
                userID: loadedUser._id
            }, 'secretprivatekey',
                { expiresIn: '1h' }
            );

            const session = new Session({
                token,
                userId: loadedUser._id,
            })
            session.save();

            res.status(200).json({ 
                token: token, 
                userId: loadedUser._id, 
                username: loadedUser.username,
                email: loadedUser.email,
                isAdmin: loadedUser.isAdmin
            })
        })
        .catch(err => {
            res.status(200).json({ message: 'Wrong Credentials' })
        });
};


exports.deleteUser = (req, res) => {
    User.deleteOne({ _id: req.body.userId }).then((error, data) => {
        if (error) {
            return res.status(200).json({ message: 'User delete error' });
        }
        return res.status(200).json({ message: 'User Deleted' });
    })
}
