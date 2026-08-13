const express = require("express");

const {
    createSale,
    getAllSales,
    getSalesByProductID
} = require("../controllers/sale.controller");

const router = express.Router();

router.post("/sales", createSale);

router.get("/sales", getAllSales);

router.get(
    "/sales/product/:ProductID",
    getSalesByProductID
);

module.exports = router;