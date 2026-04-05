const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const db = require('./db');
const Person = require('./models/Person');
const Items = require('./models/items');

app.use(bodyParser.json());




const personRoutes = require('./routes/personRoutes');
const menuRoutes = require('./routes/menuRoutes');

app.use('/menu',menuRoutes);
app.use('/person',personRoutes);
 


app.listen(3000,()=>{
  console.log("server is listening on port 3000");
});
