const mongoose = require("mongoose");
const Schema = mongoose.Schema; 

const reviewSchema = new Schema({
    comment: String,
    rating: {
        type: Number,
        min: 1,
        max: 5,
    },
    createdAt: {
        type: Date,
        default: Date.now() 
    }
});

module.exports = mongoose.model("Review", reviewSchema);

//as we have learned relationships 
//now so we may decide it as one to many relationships
//So for every listing there can be multiple reviews from different users
//this is an one to many relationship.(one listing has many reviews)