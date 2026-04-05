
const express = require('express');

const router = express.Router();

const Items = require('./../models/items');





// Add 'async' to the arrow function




router.get('/', async (req,res)=>{
try{

    const data = await Items.find();
    console.log('data fetched succefully');
    res.status(200).json(data);

  }
  catch(err){
  console.log("Error :", err);
    res.status(500).json({ err: 'Internal Server Error' });
  }
})

router.get('/:it', async (req, res) =>{
    try{

      const it = req.params.it.trim();
      const response = await Items.find({
        name: { $regex: `^${it}$`, $options: 'i' }
      });

      if (response.length === 0) {
        return res.status(404).json({ error: "items not found here" });
      }

      console.log('response fetched');
      res.status(200).json(response);

    }
    catch(err){

    console.log(err);
    res.status(500).json({error : 'Internal Server Error hai bhai '});

    }


});



router.post('/', async (req,res)=>{
  
  try{

    const data = req.body;
    const newItems = new Items(data);
    console.log("User is sending data to your server");

    const savedData = await newItems.save();
    console.log("Data saved succefully");
    console.log(savedData);

    res.status(200).json(savedData);
    


  }catch(err){
    console.log("got error while saving to the database", err);

    if (err.code === 11000) {
      return res.status(400).json({ err: "item name must be unique" });
    }

    res.status(500).json({err : "failed to add sorry for inconviennce"});

  }

})

module.exports = router;
