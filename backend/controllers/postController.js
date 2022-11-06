const User = require('../models/user');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.createUser = (req, res, next) => {
  // console.log("body",req.body );
  const username = req.body.username;
  const email = req.body.email;
  const password = req.body.password;
  bcrypt
  .hash(password,12)
  .then(hashedpassword => {
    const user = new User({
      Username: username,
      EmailAddress: email,
      Password: hashedpassword
  });
  return user.save();
})
.then(result =>{
  res.status(201).json({message: 'User created'});
})
  .catch(err =>{
    console.log(err);
  });
};


exports.loginUser = (req, res, next) => {
  console.log(req.body );
  const username = req.body.username;
  const password = req.body.password;
  let loadedUser;
  User.findOne({username:username})
  .then(user => {
    if(!user) {
      const error = new Error('A user with this username could not be found');
      error.statusCode=401;
      throw error;
    }
    loadedUser = user;
    return bcrypt.compare(password,user.password);
  })
  .then(isEqual => {
    if(!isEqual) {
      const error = new Error('Wrong Password');
      error.statusCode=401;
      throw error;
    }
    const token = jwt.sign({
      username: loadedUser.username,
      userID: loadedUser._id.tostring()
    }, 'secretprivatekey',
    {expiresIn: '1h'}
    );
    res.status(200).json({token: token, userID: loadedUser._id.tostring()})
    
  })
  .catch(err =>{
    console.log(err);
  });


};



