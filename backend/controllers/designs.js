const Design = require('../models/design')

exports.createDesign = async (req, res) => {
    const design = await new Design({
        userId: req.userId,
        xml: req.body.xml,
        name: req.body.name
    }).save();

    // TODO: Error Handling
    res.status(201).json(design);
}

exports.getAllDesigns = (req, res) => {
    Design.find({ userId: req.userId }, (error, data) => {
        if (error) {
            return res.status(200).json([]);
        } else {
            if (data.length > 0) {
                const map = data.map(design => {
                    return {
                        designId: design._id,
                        createdAt: design.createdAt,
                        name: design.name
                    }
                });
                return res.status(200).json(map);
            }
            return res.status(200).json([]);
        }
    });
}

exports.deleteDesign = async (req, res) => {
    Design.deleteOne({ _id: req.body.designId }).then((error, data) => {
        if (error) {
            return res.status(200).json({ message: 'Design delete error' });
        }
        return res.status(200).json({ message: 'Design Deleted' });
    })
}

exports.getDesign = (req, res) => {
    Design.findOne({ _id: req.body.designId }, (error, data) => {
        if (error) {
            return res.status(200).json("Not Found");
        } else {
            return res.status(200).json(data);
        }
    });
}

exports.updateDesign = (req, res) => {
    Design.updateOne(
        { _id: req.body.designId },
        { xml: req.body.xml, name: req.body.name }, (error, data) => {
        if (error) {
            return res.status(200).json({status: "Error"});
        } else {
            return res.status(200).json({status: "Updated"});
        }
    });
}