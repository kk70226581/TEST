const mongoose = require('mongoose');
require('dotenv').config();

const mongoURL = process.env.DB_URL;

async function connectDB() {
  try {
    await mongoose.connect(mongoURL, {
      serverSelectionTimeoutMS: 10000
    });

    console.log('connected to mongodb server');
    console.log('Database name:', mongoose.connection.name);
    console.log('Host:', mongoose.connection.host);
  } catch (err) {
    console.error('MongoDb connection Error', err);
    throw err;
  }

  const db = mongoose.connection;

  db.on('disconnected', () => {
    console.log('MongoDB disconnected');
  });

  db.on('error', (err) => {
    console.error('MongoDb connection Error', err);
  });

  return db;
}

module.exports = connectDB;
