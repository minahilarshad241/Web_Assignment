const mongoose = require('mongoose');
const dns = require('dns');

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/study-nest';
  dns.setServers(['8.8.8.8', '1.1.1.1']);
  await mongoose.connect(uri);
  console.log('MongoDB connected');
};

module.exports = connectDB;
