const Service = require("../models/serviceModel");


// ⭐ ADD SERVICE (Vendor)
exports.addService = async (req, res) => {
  try {

    const imagePaths = req.files
      ? req.files.map(file => `/uploads/${file.filename}`)
      : [];

    const service = await Service.create({
      vendor: req.vendor.id,
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      category: req.body.category,
      images: imagePaths
    });

    res.status(201).json(service);

  } catch (error) {
    console.log(error);
    res.status(500).json({ error: error.message });
  }
};



// ⭐ USER → VIEW SERVICES BY CATEGORY
exports.getServicesByCategory = async (req, res) => {
  try {

    const filter = {};

    if (req.query.type) {
      filter.category = req.query.type;
    }

    const services = await Service.find(filter)
      .populate({
        path: "vendor",
        match: { status: "approved" }
      });

    const filteredServices = services.filter(
      service => service.vendor !== null
    );

    res.json(filteredServices);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// ⭐ VENDOR → VIEW OWN SERVICES
exports.getMyServices = async (req, res) => {
  try {

    const services = await Service.find({
      vendor: req.vendor.id
    });

    res.json(services);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};



// ⭐ DELETE SERVICE
exports.deleteService = async (req, res) => {
  try {

    await Service.findOneAndDelete({
      _id: req.params.id,
      vendor: req.vendor.id
    });

    res.json({ message: "Service deleted" });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
