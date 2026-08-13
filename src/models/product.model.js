const pool = require("../config/db");

const createProduct = async (
    ProductName,
    Price,
    StockQuantity,
    SupplierID
) => {
    const [result] = await pool.query(
        `
        INSERT INTO Products
        (ProductName, Price, StockQuantity, SupplierID)
        VALUES (?, ?, ?, ?)
        `,
        [ProductName, Price, StockQuantity, SupplierID]
    );

    return result;
};

const getAllProducts = async () => {
    const [rows] = await pool.query(`
        SELECT *
        FROM Products
    `);

    return rows;
};

const getProductByID = async (ProductID) => {
    const [rows] = await pool.query(
        `
        SELECT *
        FROM Products
        WHERE ProductID = ?
        `,
        [ProductID]
    );

    return rows[0];
};

const updateProduct = async (
    ProductID,
    ProductName,
    Price,
    StockQuantity,
    SupplierID
) => {
    const [result] = await pool.query(
        `
        UPDATE Products
        SET ProductName = ?,
            Price = ?,
            StockQuantity = ?,
            SupplierID = ?
        WHERE ProductID = ?
        `,
        [
            ProductName,
            Price,
            StockQuantity,
            SupplierID,
            ProductID
        ]
    );

    return result;
};

const deleteProduct = async (ProductID) => {
    const [result] = await pool.query(
        `
        DELETE FROM Products
        WHERE ProductID = ?
        `,
        [ProductID]
    );

    return result;
};

const updateBreadPrice = async () => {
    const [result] = await pool.query(`
        UPDATE Products
        SET Price = 25.00
        WHERE ProductName = 'Bread'
    `);

    return result;
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductByID,
    updateProduct,
    deleteProduct,
    updateBreadPrice
};