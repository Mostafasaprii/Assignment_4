const pool = require("../config/db");

const seedDatabase = async () => {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

       
        await connection.query("DELETE FROM Sales");
        await connection.query("DELETE FROM Products");
        await connection.query("DELETE FROM Suppliers");

        
        await connection.query("ALTER TABLE Sales AUTO_INCREMENT = 1");
        await connection.query("ALTER TABLE Products AUTO_INCREMENT = 1");
        await connection.query("ALTER TABLE Suppliers AUTO_INCREMENT = 1");


        const [supplierResult] = await connection.query(
            `
            INSERT INTO Suppliers
            (SupplierName, ContactNumber)
            VALUES (?, ?)
            `,
            ["FreshFoods", "01001234567"]
        );

        const SupplierID = supplierResult.insertId;

        
        const [milkResult] = await connection.query(
            `
            INSERT INTO Products
            (ProductName, Price, StockQuantity, SupplierID)
            VALUES (?, ?, ?, ?)
            `,
            ["Milk", 15.00, 50, SupplierID]
        );

        const MilkProductID = milkResult.insertId;

       
        await connection.query(
            `
            INSERT INTO Products
            (ProductName, Price, StockQuantity, SupplierID)
            VALUES (?, ?, ?, ?)
            `,
            ["Bread", 10.00, 30, SupplierID]
        );

        
        await connection.query(
            `
            INSERT INTO Products
            (ProductName, Price, StockQuantity, SupplierID)
            VALUES (?, ?, ?, ?)
            `,
            ["Eggs", 20.00, 40, SupplierID]
        );

        
        await connection.query(
            `
            INSERT INTO Sales
            (ProductID, QuantitySold, SaleDate)
            VALUES (?, ?, ?)
            `,
            [MilkProductID, 2, "2025-05-20"]
        );

        await connection.commit();

        console.log("Assignment data inserted successfully");

    } catch (error) {
        await connection.rollback();

        console.error("Failed to insert assignment data:");
        console.error(error);

    } finally {
        connection.release();
    }
};

module.exports = seedDatabase;