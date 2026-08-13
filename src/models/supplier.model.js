const pool = require("../config/db");

const createSupplier = async (SupplierName, ContactNumber) => {
    const [result] = await pool.query(
        `
        INSERT INTO Suppliers
        (SupplierName, ContactNumber)
        VALUES (?, ?)
        `,
        [SupplierName, ContactNumber]
    );

    return result;
};

const getAllSuppliers = async () => {
    const [rows] = await pool.query(`
        SELECT *
        FROM Suppliers
    `);

    return rows;
};

const updateSupplier = async (
    SupplierID,
    SupplierName,
    ContactNumber
) => {
    const [result] = await pool.query(
        `
        UPDATE Suppliers
        SET SupplierName = ?,
            ContactNumber = ?
        WHERE SupplierID = ?
        `,
        [SupplierName, ContactNumber, SupplierID]
    );

    return result;
};

const deleteSupplier = async (SupplierID) => {
    const [result] = await pool.query(
        `
        DELETE FROM Suppliers
        WHERE SupplierID = ?
        `,
        [SupplierID]
    );

    return result;
};

module.exports = {
    createSupplier,
    getAllSuppliers,
    updateSupplier,
    deleteSupplier
};