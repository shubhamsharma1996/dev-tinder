const mongoose = require("mongoose");

const connectDb = async () => {
  await mongoose.connect(
    "mongodb+srv://merakishubham14_db_user:ds09rLw8tiXpeYpc@cluster0.mn6ir56.mongodb.net/devTinder",
  );
};

module.exports = connectDb;
