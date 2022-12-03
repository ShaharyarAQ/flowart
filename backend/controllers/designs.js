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
    Design.find({ userId: req.userId }, (error, data) => {
        if (error) {
            res.status(200).json([]);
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

exports.deleteDesign = async (req, res) => {
    const designId = req.body.designId;
    Design.remove({ designId }).then(res => {
        res.status(200).json({ message: 'Design Deleted' });
    }).catch(res => {
        res.status(401).json({ message: 'Unable to delete' })
    })
}