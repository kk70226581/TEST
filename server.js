const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const connectDB = require('./db');
const Person = require('./models/Person');
const Items = require('./models/items');

require('dotenv').config();
const PORT = process.env.PORT || 3000;
app.use(bodyParser.json());




const personRoutes = require('./routes/personRoutes');
const menuRoutes = require('./routes/menuRoutes');

app.use('/menu',menuRoutes);
app.use('/person',personRoutes);


 
(async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log("server is listening on port 3000");
    });
  } catch (err) {
    console.error('Failed to start server because database connection failed');
  }
})();
