const productService = require("../services/product.service");

const createProduct = async (req, res) => {
    try {
        const {
            ProductName,
            Price,
            StockQuantity,
            SupplierID
        } = req.body;

        const result = await productService.createProduct(
            ProductName,
            Price,
            StockQuantity,
            SupplierID
        );

        res.status(201).json({
            message: "Product created successfully",
            ProductID: result.insertId
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to create product"
        });
    }
};

const getAllProducts = async (req, res) => {
    try {
        const products = await productService.getAllProducts();

        res.status(200).json(products);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve products"
        });
    }
};

const getProductByID = async (req, res) => {
    try {
        const { ProductID } = req.params;

        const product =
            await productService.getProductByID(ProductID);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json(product);

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to retrieve product"
        });
    }
};

const updateProduct = async (req, res) => {
    try {
        const { ProductID } = req.params;

        const {
            ProductName,
            Price,
            StockQuantity,
            SupplierID
        } = req.body;

        const result = await productService.updateProduct(
            ProductID,
            ProductName,
            Price,
            StockQuantity,
            SupplierID
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product updated successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to update product"
        });
    }
};

const deleteProduct = async (req, res) => {
    try {
        const { ProductID } = req.params;

        const result =
            await productService.deleteProduct(ProductID);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to delete product"
        });
    }
};

const updateBreadPrice = async (req, res) => {
    try {
        const result =
            await productService.updateBreadPrice();

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Bread product not found"
            });
        }

        res.status(200).json({
            message: "Bread price updated successfully"
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            message: "Failed to update Bread price"
        });
    }
};

module.exports = {
    createProduct,
    getAllProducts,
    getProductByID,
    updateProduct,
    deleteProduct,
    updateBreadPrice
};