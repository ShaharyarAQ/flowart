const User = require('../models/user');

const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

exports.createUser = (req, res, next) => {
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
  User.findOne({Username:username})
  .then(user => {
    if(!user) {
      console.log('Then Block, User does not exist');
      // res.status(401).json({message:'User does not exist'});
      const error = new Error('A user with this username could not be found');
      error.statusCode=401;
      throw error;
    }
    console.log('User exists, comparing password now');
    loadedUser = user;
    return bcrypt.compare(password,user.Password);
  })
  .then(isEqual => {
    if(!isEqual) {
      console.log('Wrong password');
      const error = new Error('Wrong Password');
      error.statusCode=401;
      throw error;
    }
    const token = jwt.sign({
      username: loadedUser.Username,
      userID: loadedUser._id
    }, 'secretprivatekey',
    {expiresIn: '1h'}
    );
    console.log('Password also matches, sending response to the frontend');
    res.status(200).json({token: token, userID:loadedUser._id, username: loadedUser.Username}) 
  })
  .catch(err =>{
    console.log('Catch block');
    console.log(err);
    res.status(401).json({message:'Wrong Credentials'})
  });
};


exports.deleteUser = (req, res, next) => {
  const username = req.body.username;
  User.findOne({Username:username})
  .then(user => {
    if(!user) {
      res.status(401).json({message:'User does not exist'});
    }
    console.log('User exists');
    User.remove({Username:username}).then(res => {
      res.status(200).json({message:'User Deleted'});
    }).catch(res => {
      console.log('User Not Deleted');
    })

  })


}

