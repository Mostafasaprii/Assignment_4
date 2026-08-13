const reportModel = require("../models/report.model");

const getTotalQuantitySold = async () => {
    return await reportModel.getTotalQuantitySold();
};

const getHighestStockProduct = async () => {
    return await reportModel.getHighestStockProduct();
};

const getSuppliersStartingWithF = async () => {
    return await reportModel.getSuppliersStartingWithF();
};

const getProductsNeverSold = async () => {
    return await reportModel.getProductsNeverSold();
};

const getAllSalesWithProductName = async () => {
    return await reportModel.getAllSalesWithProductName();
};

module.exports = {
    getTotalQuantitySold,
    getHighestStockProduct,
    getSuppliersStartingWithF,
    getProductsNeverSold,
    getAllSalesWithProductName
};