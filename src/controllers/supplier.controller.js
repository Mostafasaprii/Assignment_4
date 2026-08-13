const supplierService = require("../services/supplier.service");

const createSupplier = async (req, res) => {
    try {
        const {
            SupplierName,
            ContactNumber
        } = req.body;

        const result = await supplierService.createSupplier(
            SupplierName,
            ContactNumber
        );

        res.status(201).json({
            message: "Supplier created successfully",
            SupplierID: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to create supplier"
        });
    }
};

const getAllSuppliers = async (req, res) => {
    try {
        const suppliers = await supplierService.getAllSuppliers();

        res.status(200).json(suppliers);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve suppliers"
        });
    }
};

const updateSupplier = async (req, res) => {
    try {
        const { SupplierID } = req.params;

        const {
            SupplierName,
            ContactNumber
        } = req.body;

        const result = await supplierService.updateSupplier(
            SupplierID,
            SupplierName,
            ContactNumber
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Supplier not found"
            });
        }

        res.status(200).json({
            message: "Supplier updated successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to update supplier"
        });
    }
};

const deleteSupplier = async (req, res) => {
    try {
        const { SupplierID } = req.params;

        const result = await supplierService.deleteSupplier(
            SupplierID
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Supplier not found"
            });
        }

        res.status(200).json({
            message: "Supplier deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to delete supplier"
        });
    }
};

module.exports = {
    createSupplier,
    getAllSuppliers,
    updateSupplier,
    deleteSupplier
};