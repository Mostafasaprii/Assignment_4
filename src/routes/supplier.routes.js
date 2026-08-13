const express = require("express");

const {
    createSupplier,
    getAllSuppliers,
    updateSupplier,
    deleteSupplier
} = require("../controllers/supplier.controller");

const router = express.Router();

router.post("/suppliers", createSupplier);

router.get("/suppliers", getAllSuppliers);

router.put("/suppliers/:SupplierID", updateSupplier);

router.delete("/suppliers/:SupplierID", deleteSupplier);

module.exports = router;