const sequelize = require("./config/database");

const User = require("./models/User");
const Bus = require("./models/Bus");

async function seedData() {
  try {
    await sequelize.sync({ force: true });

    await User.bulkCreate([
      {
        name: "Zaid",
        email: "zaid@gmail.com",
        phone: "9876543210",
      },
      {
        name: "Ali",
        email: "ali@gmail.com",
        phone: "9876543211",
      },
      {
        name: "Ahmed",
        email: "ahmed@gmail.com",
        phone: "9876543212",
      },
    ]);

    await Bus.bulkCreate([
      {
        busNumber: "UP81A1001",
        source: "Delhi",
        destination: "Lucknow",
        totalSeats: 50,
        availableSeats: 25,
      },
      {
        busNumber: "UP81A1002",
        source: "Agra",
        destination: "Jaipur",
        totalSeats: 40,
        availableSeats: 8,
      },
    ]);

    console.log("Sample Data Inserted");
    process.exit();
  } catch (error) {
    console.log(error);
  }
}

seedData();