const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("DATABASE is connected");
    console.log("Database Host:", mongoose.connection.host);
    console.log("Database Name:", mongoose.connection.name);
  } catch (error) {
    console.log("DB is not connected", error);
  }
};

module.exports = connectDB;
