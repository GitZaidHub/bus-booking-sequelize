const { Sequelize } = require("sequelize");

const sequelize = new Sequelize(
  "bus_booking_db",
  "root",
  "your_password",
  {
    host: "localhost",
    dialect: "mysql",
    logging: false,
  }
);

module.exports = sequelize;