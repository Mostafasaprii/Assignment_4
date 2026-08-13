const pool = require("../config/db");

const getTotalQuantitySold = async () => {
    const [rows] = await pool.query(`
        SELECT
            Products.ProductID,
            Products.ProductName,
            COALESCE(SUM(Sales.QuantitySold), 0) AS TotalQuantitySold
        FROM Products
        LEFT JOIN Sales
            ON Products.ProductID = Sales.ProductID
        GROUP BY
            Products.ProductID,
            Products.ProductName
    `);

    return rows;
};

const getHighestStockProduct = async () => {
    const [rows] = await pool.query(`
        SELECT *
        FROM Products
        ORDER BY StockQuantity DESC
        LIMIT 1
    `);

    return rows[0];
};

const getSuppliersStartingWithF = async () => {
    const [rows] = await pool.query(`
        SELECT *
        FROM Suppliers
        WHERE SupplierName LIKE 'F%'
    `);

    return rows;
};

const getProductsNeverSold = async () => {
    const [rows] = await pool.query(`
        SELECT Products.*
        FROM Products
        LEFT JOIN Sales
            ON Products.ProductID = Sales.ProductID
        WHERE Sales.ProductID IS NULL
    `);

    return rows;
};

const getAllSalesWithProductName = async () => {
    const [rows] = await pool.query(`
        SELECT
            Products.ProductName,
            Sales.QuantitySold,
            Sales.SaleDate
        FROM Sales
        INNER JOIN Products
            ON Sales.ProductID = Products.ProductID
    `);

    return rows;
};

module.exports = {
    getTotalQuantitySold,
    getHighestStockProduct,
    getSuppliersStartingWithF,
    getProductsNeverSold,
    getAllSalesWithProductName
};