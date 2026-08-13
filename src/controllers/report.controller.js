const reportService = require("../services/report.service");

const getTotalQuantitySold = async (req, res) => {
    try {
        const result =
            await reportService.getTotalQuantitySold();

        res.status(200).json(result);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve total quantity sold"
        });
    }
};

const getHighestStockProduct = async (req, res) => {
    try {
        const result =
            await reportService.getHighestStockProduct();

        res.status(200).json(result);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve highest stock product"
        });
    }
};

const getSuppliersStartingWithF = async (req, res) => {
    try {
        const result =
            await reportService.getSuppliersStartingWithF();

        res.status(200).json(result);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve suppliers"
        });
    }
};

const getProductsNeverSold = async (req, res) => {
    try {
        const result =
            await reportService.getProductsNeverSold();

        res.status(200).json(result);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve products never sold"
        });
    }
};

const getAllSalesWithProductName = async (req, res) => {
    try {
        const result =
            await reportService.getAllSalesWithProductName();

        res.status(200).json(result);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve sales report"
        });
    }
};

module.exports = {
    getTotalQuantitySold,
    getHighestStockProduct,
    getSuppliersStartingWithF,
    getProductsNeverSold,
    getAllSalesWithProductName
};
