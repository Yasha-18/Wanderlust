const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("../schema.js");
const Listing = require("../models/listing.js");

const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
      console.log(error);
      if(error) {
        let errMsg = error.details.map((el) => el.message).join (",");
        throw new ExpressError (400, errMsg);
      } else {
        next();
      }
};


//Index Route-step17
router.get("/", wrapAsync(async (req, res)=>{
    const allListings = await Listing.find({});
    console.log(allListings);
    res.render("listings/index.ejs", {allListings});
}));

//New Route-Step 19
router.get("/new",(req, res)=>{
    res.render("listings/new.ejs");
});

//Show Route-Step 18
router.get("/:id", wrapAsync(async (req, res)=> {
    //console.log(mongoose.modelNames());
    let { id } = req.params;
    const listing = await Listing.findById(id).populate("reviews");
    res.render("listings/show.ejs", { listing });
}));

//Create Route-Step 20
router.post("/", validateListing, wrapAsync(async (req, res, next)=>{
    //let {title, description, image, price, country, location} =req.body;
      const newListing = new Listing(req.body.listing);
      await newListing.save();
      res.redirect("/listings");
   })
);

//Edit Route-step20
router.get("/:id/edit", wrapAsync(async (req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);
    res.render("listings/edit.ejs", { listing });
}));

//Update route-step20 
router.put("/:id",validateListing, wrapAsync(async (req, res) =>{
    if (!req.body.listing) {
        throw new ExpressError(400, "Send valid data for listing");
    }
    let { id } = req.params;
    await Listing.findByIdAndUpdate(id, {...req.body.listing });
    res.redirect(`/listings/${id}`);
}));

//Delete Route
router.delete("/:id", wrapAsync(async (req, res) =>{
    let { id } = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
}));

module.exports = router;