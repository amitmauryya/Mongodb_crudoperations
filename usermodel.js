const mongoose = require('mongoose');

mongoose.connect(`mongodb://127.0.0.1:27017/mongopractice`)

// here schema is created by me 
// structure ki document kaisa hoga 
const userschema = mongoose.Schema({
    name: String,
    email: String,
    phone: Number
})

  module.exports = mongoose.model("user", userschema)  // collection 




