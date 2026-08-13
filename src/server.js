const createDatabase = require("./database/createDatabase");
const createTables = require("./database/createTables");
const app = require("./app");

const PORT = 3000;

const startServer = async () => {
    try {
        await createDatabase();

        await createTables();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Failed to start application:", error);
    }
};

startServer();