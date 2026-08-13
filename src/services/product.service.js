const productModel = require("../models/product.model");

const createProduct = async (
    ProductName,
    Price,
    StockQuantity,
    SupplierID
) => {
    return await productModel.createProduct(
        ProductName,
        Price,
        StockQuantity,
        SupplierID
    );
};

const getAllProducts = async () => {
    return await productModel.getAllProducts();
};

const getProductByID = async (ProductID) => {
    return await productModel.getProductByID(ProductID);
};

const updateProduct = async (
    ProductID,
    ProductName,
    Price,
    StockQuantity,
    SupplierID
) => {
    return await productModel.updateProduct(
        ProductID,
        ProductName,
        Price,
        StockQuantity,
        SupplierID
    );
};

const deleteProduct = async (ProductID) => {
    return await productModel.deleteProduct(ProductID);
};

const updateBreadPrice = async () => {
    return await productModel.updateBreadPrice();
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductByID,
    updateProduct,
    deleteProduct,
    updateBreadPrice
};