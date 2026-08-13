const pool = require("../config/db");

const addCategory = async () => {
    const [result] = await pool.query(`
        ALTER TABLE Products
        ADD COLUMN Category VARCHAR(255)
    `);

    return result;
};

const removeCategory = async () => {
    const [result] = await pool.query(`
        ALTER TABLE Products
        DROP COLUMN Category
    `);

    return result;
};

const changeContactNumber = async () => {
    const [result] = await pool.query(`
        ALTER TABLE Suppliers
        MODIFY COLUMN ContactNumber VARCHAR(15)
    `);

    return result;
};

const addNotNullToProductName = async () => {
    const [result] = await pool.query(`
        ALTER TABLE Products
        MODIFY COLUMN ProductName VARCHAR(255) NOT NULL
    `);

    return result;
};

module.exports = {
    addCategory,
    removeCategory,
    changeContactNumber,
    addNotNullToProductName
};