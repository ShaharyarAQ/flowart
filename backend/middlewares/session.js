const Sessions = require('../models/session');

exports.validateSession = async (req, res, next) => {
    
    // TODO: Add token validations
    if(!req.headers.token){
        res.status(401).json("Unauthorized Access");
    }

    const user = await Sessions.findOne({token: req.headers.token});
    if(!user){
        res.status(401).json("Unauthorized Access");
    }

    req.userId = user.userId;
    next();
};