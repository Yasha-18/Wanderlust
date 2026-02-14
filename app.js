const express = require("express");
const app = express();
const mongoose = require("mongoose");
const Listing = require("./models/listing.js");
//this was written to connect ejs templates or views path
const path = require("path");
//for PUT request to work-Step 20
const methodOverride = require("method-override");
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("./schema.js");
const Review = require("./models/review.js");

const listings = require("./routes/listing.js");
const reviews = require ("./routes/review.js"); 


//Connecting to DB-step10
const MONGO_URL = "mongodb://127.0.0.1:27017/Wanderlust";

main()
.then(()=>{
    console.log("connected to DB");
})
.catch((err)=>{
    console.log(err);
});

async function main(){
    await mongoose.connect(MONGO_URL);
}

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
// for show route
app.use(express.urlencoded({extended: true}));
//for method override
app.use(methodOverride("_method"));
app.engine("ejs", ejsMate);
app.use(express.static(path.join(__dirname, "/public"))); //to use public folder step 3(styling)


//Our first API call-step 9
app.get("/", (req,res)=>{ 
    res.send("Hi, I am root");
});

/*const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
      console.log(error);
      if(error) {
        let errMsg = error.details.map((el) => el.message).join (",");
        throw new ExpressError (400, errMsg);
      } else {
        next();
      }
};*/

/*const validateReview = (req, res, next) => {
    let { error } = reviewSchema.validate(req.body);
      console.log(error);
      if(error) {
        let errMsg = error.details.map((el) => el.message).join (",");
        throw new ExpressError (400, errMsg);
      } else {
        next();
      }
};*/


//Index Route-step17
/*app.get("/listings", wrapAsync(async (req, res)=>{
    const allListings = await Listing.find({});
    console.log(allListings);
    res.render("listings/index.ejs", {allListings});
}));

//New Route-Step 19
app.get("/listings/new",(req, res)=>{
    res.render("listings/new.ejs");
});

//Show Route-Step 18
app.get("/Listings/:id", wrapAsync(async (req, res)=> {
    //console.log(mongoose.modelNames());
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    res.render("listings/show.ejs", { listing });
}));

//Create Route-Step 20
app.post("/listings", validateListing, wrapAsync(async (req, res, next)=>{
    //let {title, description, image, price, country, location} =req.body;
      const newListing = new Listing(req.body.listing);
      await newListing.save();
      res.redirect("/listings");
   })
);

//Edit Route-step20
app.get("/listings/:id/edit", wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing });
}));

//Update route-step20 
app.put("/listings/:id",validateListing, wrapAsync(async (req, res) =>{
    if (!req.body.listing) {
        throw new ExpressError(400, "Send valid data for listing");
    }
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing });
    res.redirect(`/listings/${id}`);
}));

//Delete Route
app.delete("/listings/:id", wrapAsync(async (req, res) =>{
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
}));*/

app.use("/listings", listings);
app.use ("/listings/:id/reviews", reviews);

//Reviews
//Post review Route
/*app.post("/listings/:id/reviews", validateReview, wrapAsync(async (req, res)=> {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    listing.reviews.push(newReview);

    await newReview.save();
    await listing.save();

    res.redirect(`/listings/${req.params.id}`);
}));

//Delete review route
app.delete("/listings/:id/reviews/:reviewId", wrapAsync(async (req, res) => {
  let { id, reviewId } = req.params;
  
  await Listing.findByIdAndUpdate(id, {$pull: {reviews: reviewId}});
  await Review.findByIdAndDelete(reviewId);

  res.redirect(`/listings/${id}`);
}));*/


//app.get("/testListing",async (req, res)=>{
//    let sampleListing = new Listing({
//        title: "My New Villa",
//       description: "By the beach",
//        price: 1200,
//        location: "Calangute, Goa",
//        country: "India",
//    });
//    await sampleListing.save();
//    console.log("sample was saved");
//    res.send("Successful testing");
//});

app.use((req, res, next) => {
    next(new ExpressError(404, "Page Not Found!"));
});

app.use ((err, req, res, next) => {
    let {statusCode=500, message="Something went wrong!"} = err;
    res.status(statusCode).render("error.ejs", { message });
    //res.status(statusCode).send(message);
});

//port establisment-step 7
app.listen(5000, ()=>{              
    console.log("server is listening to port 5000");
});