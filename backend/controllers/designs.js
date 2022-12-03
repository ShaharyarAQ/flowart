const Design = require('../models/design')

exports.createDesign = (req, res) => {
    const design = new Design({
        userId: req.userId,
        xml: req.body.xml,
        name: req.body.name
    }).save();

    // TODO: Error Handling
    res.status(201).json("Created");
}

exports.getAllDesigns = async (req, res) => {
    await Design.find({ userId: req.userId }, (error, data) => {
        if (error) {
            res.status(200).json({}); 
        } else {
            if (data.length > 0) {
                const map = data.map(design => {
                    return {
                        designId: design._id,
                        createtAt: design.createdAt,
                        name: design.name
                    }
                });
                res.status(200).json(map);
            }
            res.status(200).json({});   
        }
    });
}