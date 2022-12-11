const Query = require('../models/query')

exports.sendQuery = (req, res, next) => {
    const name = req.body.name;
    const email = req.body.email;
    const message = req.body.message;
    const query = new Query({
        name: name,
        email: email,
        message: message
    });
    return query.save().then(result => {
        res.status(201).json({ message: 'Query Sent'});
    })
    .catch(error => {
        console.log(err);
    })
};
