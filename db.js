const mongoose = require('mongoose');

const mongoURL = 'mongodb://127.0.0.1:27017/items';

mongoose.connect(mongoURL,{
   
})

const db = mongoose.connection;

db.on('connected', ()=>{
    console.log("connected to mongodb server");
})

db.on('disconnected', ()=>{
    console.log('MongoDB disconnected');
})

db.on('error',(err)=>{
    console.error('MongoDb connection Error',err);
})

 module.exports = db;