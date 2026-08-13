const pool = require("../config/db");

const createSale = async (ProductID, QuantitySold, SaleDate) => {
    const [result] = await pool.query(
        `
        INSERT INTO Sales
        (ProductID, QuantitySold, SaleDate)
        VALUES (?, ?, ?)
        `,
        [ProductID, QuantitySold, SaleDate]
    );

    return result;
};

const getAllSales = async () => {
    const [rows] = await pool.query(`
        SELECT *
        FROM Sales
    `);

    return rows;
};

const getSalesByProductID = async (ProductID) => {
    const [rows] = await pool.query(
        `
        SELECT *
        FROM Sales
        WHERE ProductID = ?
        `,
        [ProductID]
    );

    return rows;
};

module.exports = {
    createSale,
    getAllSales,
    getSalesByProductID
};