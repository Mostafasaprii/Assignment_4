const express = require("express");

const {
    addCategory,
    removeCategory,
    changeContactNumber,
    addNotNullToProductName
} = require("../controllers/databaseModification.controller");

const router = express.Router();

router.put("/database/products/add-category", addCategory);

router.put("/database/products/remove-category", removeCategory);

router.put(
    "/database/suppliers/change-contact-number",
    changeContactNumber
);

router.put(
    "/database/products/product-name-not-null",
    addNotNullToProductName
);

module.exports = router;