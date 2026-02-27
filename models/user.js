const mongoose = require("mongoose");
//const Schema = mongoose.Schema;  //passport-local-mongoose automatically defines a username and password field and a hash and salt field to store the username and password
const passportLocalMongoose = require("passport-local-mongoose").default;

const userSchema = new mongoose.Schema({    //since we have used local mongoose fields like username and password will automatically be added to our schema so that is why we only mentioned email explicitly in our schema           
   email: {    
    type: String,
    required: true
   } 
});

userSchema.plugin(passportLocalMongoose);

const User = mongoose.model('User', userSchema);
module.exports= User;