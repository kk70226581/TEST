const express = require('express');

const router = express.Router();

const Person = require('./../models/Person');

router.post('/', async (req, res) => {
  try {
    const data = req.body;
    const newPerson = new Person(data);
    const savedPerson = await newPerson.save();

    console.log('Data saved successfully');
    res.status(200).json(savedPerson);
  } catch (error) {
    console.log("Error saving names:", error);

    if (error.code === 11000) {
      return res.status(400).json({ error: 'email must be unique' });
    }

    if (error.name === 'ValidationError') {
      return res.status(400).json({ error: error.message });
    }

    res.status(500).json({ error: 'Internal Server Error' });
  }
});







router.get('/:workType', async (req,res) =>{

  try{
    const workType= req.params.workType;
    if(workType == 'chef' || workType =='manager' || workType == 'waiter'){
     
      const response = await Person.find({work : workType});
      console.log('response fetched');
      res.status(200).json(response);

    }else{
      res.status(404).json({error : 'Invalid work type'});
    }

  }catch(err){
    console.log(err);
    res.status(500).json({error : 'Internal Server Error'});
  }

});


router.get('/',async (req,res)=>{
  try{

    const data = await Person.find();
    console.log('data fetched succefully');
    res.status(200).json(data);

  }
  catch(err){
  console.log("Error :", err);

    if (err.name === 'CastError') {
      return res.status(400).json({ err: 'Invalid person id' });
    }

    res.status(500).json({ err: 'Internal Server Error hhh' });
  }
})



router.put('/:_id',  async (req,res)=>{

    try{
        const personId = req.params._id;
        const updatedPersonData = req.body;

       const response = await Person.findByIdAndUpdate(personId,updatedPersonData,{
        new : true,
        runValidators: true
       });
       
       if(!response){
        return res.status(404).json({error :"person not found"});
       }

      console.log("Data updated ....");
      res.status(200).json(response);

    }
    catch(err){

         console.log("Error :", err);

    if (err.name === 'ValidationError') {
      return res.status(400).json({ err: err.message });
    }

    if (err.name === 'CastError') {
      return res.status(400).json({ err: 'Invalid person id' });
    }

    res.status(500).json({ err: 'Internal Server Error' });
         
          
    }

});


router.delete('/:id',async (req,res)=>{
    try{
    const personId = req.params.id;
    const response = await Person.findByIdAndDelete(personId);
    
    if(!response){
        return res.status(404).json({error : 'person not found'});
    }
    console.log('person deleted');
    res.status(200).json({message: ' person deleted from data succeffully'});
    }catch(err){
             console.log("Error :", err);

    if (err.name === 'CastError') {
      return res.status(400).json({ err: 'Invalid person id' });
    }

    res.status(500).json({ err: 'Internal Server Error while deleting' });
    }

})

module.exports = router;
