const express = require("express");

const {
    createProduct,
    getAllProducts,
    getProductByID,
    updateProduct,
    deleteProduct,
    updateBreadPrice
} = require("../controllers/product.controller");

const router = express.Router();

router.post("/products", createProduct);

router.get("/products", getAllProducts);

router.get("/products/:ProductID", getProductByID);

router.put("/products/bread/price", updateBreadPrice);

router.delete("/products/:ProductID", deleteProduct);

module.exports = router;