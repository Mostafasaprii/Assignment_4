const saleService = require("../services/sale.service");

const createSale = async (req, res) => {
    try {
        const {
            ProductID,
            QuantitySold,
            SaleDate
        } = req.body;

        const result = await saleService.createSale(
            ProductID,
            QuantitySold,
            SaleDate
        );

        res.status(201).json({
            message: "Sale recorded successfully",
            SaleID: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to record sale"
        });
    }
};

const getAllSales = async (req, res) => {
    try {
        const sales = await saleService.getAllSales();

        res.status(200).json(sales);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve sales"
        });
    }
};

const getSalesByProductID = async (req, res) => {
    try {
        const { ProductID } = req.params;

        const sales =
            await saleService.getSalesByProductID(ProductID);

        res.status(200).json(sales);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve sales"
        });
    }
};

module.exports = {
    createSale,
    getAllSales,
    getSalesByProductID
};