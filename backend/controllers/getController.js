const User = require('../models/user')

exports.createUser = (req, res, next) => {
  console.log("body",req.body );
  const username = req.body.Username;
  const email = req.body.Email;
  const password = req.body.Password;
  const user = new User({
  Username: username,
  EmailAddress: email,
  Password: password
});
user.save()
.then(result =>{
  console.log('User created');
})
.catch(err => {
  console.log(err);
});
  res.status(201).json({
    message: 'User created successfully!',
  });
};
