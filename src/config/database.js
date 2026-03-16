const URI =
  "mongodb+srv://samsenwang:o6AJlqIEyrdBVz6V@cluster0.5cpbo6j.mongodb.net/?appName=Cluster0/test";

const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(URI);
};

module.exports = connectDB;
