const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {listingSchema, reviewSchema} = require("../schema.js");
const Listing = require("../models/listing.js");
const {isLoggedIn} = require("../middleware.js");

const listingController = require("../controller/listings.js");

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
router.get("/", wrapAsync(listingController.index));


//New Route-Step 19
router.get("/new", isLoggedIn, listingController.renderNewForm);

//Show Route-Step 18
router.get("/:id", wrapAsync(listingController.showListing)
);

//Create Route-Step 20
router.post("/", isLoggedIn, validateListing, wrapAsync(listingController.createListing)
);

//Edit Route-step20
router.get("/:id/edit", isLoggedIn, wrapAsync(listingController.renderEditForm)
);

//Update route-step20 
router.put("/:id", isLoggedIn, validateListing, wrapAsync(listingController.updateListing)
);

//Delete Route
router.delete("/:id", isLoggedIn, wrapAsync(listingController.destroyListing)
);

module.exports = router;