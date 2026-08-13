const databaseModificationModel = require(
    "../models/databaseModification.model"
);

const addCategory = async () => {
    return await databaseModificationModel.addCategory();
};

const removeCategory = async () => {
    return await databaseModificationModel.removeCategory();
};

const changeContactNumber = async () => {
    return await databaseModificationModel.changeContactNumber();
};

const addNotNullToProductName = async () => {
    return await databaseModificationModel.addNotNullToProductName();
};

module.exports = {
    addCategory,
    removeCategory,
    changeContactNumber,
    addNotNullToProductName
};