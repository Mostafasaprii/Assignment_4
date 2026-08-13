const mysql = require("mysql2/promise");

const createDatabase = async () => {
    const connection = await mysql.createConnection({
        host: "localhost",
        user: "root",
        password: ""
    });

    await connection.query(`
        CREATE DATABASE IF NOT EXISTS store_db
    `);

    console.log("Database store_db is ready");

    await connection.end();
};

module.exports = createDatabase;