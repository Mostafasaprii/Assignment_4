const saleModel = require("../models/sale.model");

const createSale = async (
    ProductID,
    QuantitySold,
    SaleDate
) => {
    return await saleModel.createSale(
        ProductID,
        QuantitySold,
        SaleDate
    );
};

const getAllSales = async () => {
    return await saleModel.getAllSales();
};

const getSalesByProductID = async (ProductID) => {
    return await saleModel.getSalesByProductID(ProductID);
};

module.exports = {
    createSale,
    getAllSales,
    getSalesByProductID
};