const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const users = require('./controllers/users');
const designs = require('./controllers/designs');
const queries = require('./controllers/queries');
const { validateSession } = require('./middlewares/session');
const app = express();
const port = 3000;

// Connection with DB
mongoose.connect("mongodb://localhost:27017/flowart",{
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

// Body parser to accept JSON data
app.use(bodyParser.json());

// Allow CORS
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', '*');
  res.setHeader('Access-Control-Allow-Headers', '*');
  next();
});

// Routes - Users
app.get('/getUsers', validateSession, users.getUsers )
app.post('/createUser', users.createUser);
app.post('/loginUser', users.loginUser);
app.post('/deleteUser', validateSession, users.deleteUser);

// Routes - Designs
app.get('/getAllDesigns', validateSession, designs.getAllDesigns);
app.post('/createDesign', validateSession, designs.createDesign);
app.post('/deleteDesign', validateSession, designs.deleteDesign);
app.post('/getDesign', validateSession, designs.getDesign);
app.post('/updateDesign', validateSession, designs.updateDesign);

// Routes - Queries
app.post('/sendQuery',queries.sendQuery);


// Start server
app.listen(port, () => {
  console.log(`Example app is listening on port ${port}`);
})
