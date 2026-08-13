const express = require("express");

const app = express();

app.use(express.json());

const productRoutes = require("./routes/product.routes");
const supplierRoutes = require("./routes/supplier.routes");
const saleRoutes = require("./routes/sale.routes");
const databaseModificationRoutes = require(
    "./routes/databaseModification.routes"
);
const reportRoutes = require("./routes/report.routes");

app.use("/api", productRoutes);
app.use("/api", supplierRoutes);
app.use("/api", saleRoutes);
app.use("/api", databaseModificationRoutes);
app.use("/api", reportRoutes);

module.exports = app;