// Import the mongoose library so we can define a schema and model for MongoDB.
const mongoose = require('mongoose');

// Create a schema that describes the structure of each item document in MongoDB.
const itemSchema = new mongoose.Schema({
    // The `name` field stores the item's name.
    name:{
        // The value must be a string.
        type : String,
        // This field must be provided when creating an item.
        required: true,
        // MongoDB should keep this value unique across all item documents.
        unique:true,
        // Remove extra spaces from the beginning and end of the name before saving.
        trim: true
    },
    // The `price` field stores the cost of the item.
    price:{
        // The value must be a number.
        type: Number,
        // This field is required.
        required:true
    },
    // The `taste` field stores the flavor category of the item.
    taste:{
        // The value must be a string.
        type:String,
        // Only these three values are allowed for `taste`.
        enum : ['spicy','sweet','sour']
    },
    // The `count` field stores how many items are available.
    count:{
        // The value must be a number.
        type: Number,
        // This field is required.
        required: true
    }

}

);
// Create a model named `Items` based on the schema so we can interact with the collection.
const Items = mongoose.model('Items',itemSchema);
// Export the model so other files can use it.
module.exports = Items;
