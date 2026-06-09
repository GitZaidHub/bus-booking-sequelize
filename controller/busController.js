const Bus = require("../models/Bus");
const { Op } = require("sequelize");

exports.createBus = async (req, res) => {
  try {
    const bus = await Bus.create(req.body);

    res.status(201).json(bus);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getAvailableBuses = async (req, res) => {
  try {
    const seats = parseInt(req.params.seats);

    const buses = await Bus.findAll({
      where: {
        availableSeats: {
          [Op.gt]: seats,
        },
      },
    });

    res.json(buses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};