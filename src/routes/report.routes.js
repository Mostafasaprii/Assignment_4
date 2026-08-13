const express = require("express");

const {
    getTotalQuantitySold,
    getHighestStockProduct,
    getSuppliersStartingWithF,
    getProductsNeverSold,
    getAllSalesWithProductName
} = require("../controllers/report.controller");

const router = express.Router();

router.get(
    "/reports/total-quantity-sold",
    getTotalQuantitySold
);

router.get(
    "/reports/highest-stock-product",
    getHighestStockProduct
);

router.get(
    "/reports/suppliers-starting-with-f",
    getSuppliersStartingWithF
);

router.get(
    "/reports/products-never-sold",
    getProductsNeverSold
);

router.get(
    "/reports/sales-with-product-name",
    getAllSalesWithProductName
);

module.exports = router;