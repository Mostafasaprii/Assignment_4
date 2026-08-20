const createDatabase = require("./database/createDatabase");
const createTables = require("./database/createTables");
const sequelize = require("./config/db");

require("./models");

const app = require("./app");

const PORT = 3000;

const startServer = async () => {
    try {
        await createDatabase();

        await createTables();

        await sequelize.sync();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start application:", error);
    }
};

startServer();