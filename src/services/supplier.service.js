const supplierModel = require("../models/supplier.model");

const createSupplier = async (SupplierName, ContactNumber) => {
    return await supplierModel.createSupplier(
        SupplierName,
        ContactNumber
    );
};

const getAllSuppliers = async () => {
    return await supplierModel.getAllSuppliers();
};

const updateSupplier = async (
    SupplierID,
    SupplierName,
    ContactNumber
) => {
    return await supplierModel.updateSupplier(
        SupplierID,
        SupplierName,
        ContactNumber
    );
};

const deleteSupplier = async (SupplierID) => {
    return await supplierModel.deleteSupplier(SupplierID);
};

module.exports = {
    createSupplier,
    getAllSuppliers,
    updateSupplier,
    deleteSupplier
};