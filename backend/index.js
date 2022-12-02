const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const postController = require('./controllers/postController');
const userController = require('./controllers/users');
const app = express();
const port = 3000;

mongoose.connect("mongodb://localhost:27017/FlowArt",{
  useNewURLParser: true,
  useUnifiedTopology:true
},(err)=>{
  if(err){
    console.log('err');
  }
  else{
    console.log('Successfully connected');
  }
});

app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'OPTIONS, GET, POST, PUT, PATCH, DELETE');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  next();
});

app.post('/createUser', postController.createUser);
app.post('/loginUser', postController.loginUser);
app.post('/deleteUser', postController.deleteUser);

app.get('/getUsers', userController.getUsers )

app.listen(port, () => {
  console.log(`Example app is listening on port ${port}`);
})
