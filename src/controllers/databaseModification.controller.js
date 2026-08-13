const databaseModificationService = require(
    "../services/databaseModification.service"
);

const addCategory = async (req, res) => {
    try {
        await databaseModificationService.addCategory();

        res.status(200).json({
            message: "Category column added successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to add Category column"
        });
    }
};

const removeCategory = async (req, res) => {
    try {
        await databaseModificationService.removeCategory();

        res.status(200).json({
            message: "Category column removed successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to remove Category column"
        });
    }
};

const changeContactNumber = async (req, res) => {
    try {
        await databaseModificationService.changeContactNumber();

        res.status(200).json({
            message: "ContactNumber changed to VARCHAR(15) successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to change ContactNumber"
        });
    }
};

const addNotNullToProductName = async (req, res) => {
    try {
        await databaseModificationService.addNotNullToProductName();

        res.status(200).json({
            message: "ProductName changed to NOT NULL successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to add NOT NULL constraint"
        });
    }
};

module.exports = {
    addCategory,
    removeCategory,
    changeContactNumber,
    addNotNullToProductName
};