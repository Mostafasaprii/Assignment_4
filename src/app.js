const express = require("express");
const app = express();
app.use(express.json());

const productRoutes = require("./routes/product.routes");
const supplierRoutes = require("./routes/supplier.routes");
const saleRoutes = require("./routes/sale.routes");
const databaseModificationRoutes = require("./routes/databaseModification.routes");
const reportRoutes = require("./routes/report.routes");
const userRoutes = require("./routes/user.routes");
const postRoutes = require("./routes/post.routes");
const commentRoutes = require("./routes/comment.routes");

app.use("/api", productRoutes);
app.use("/api", supplierRoutes);
app.use("/api", saleRoutes);
app.use("/api", databaseModificationRoutes);
app.use("/api", reportRoutes);
app.use("/posts", postRoutes);
app.use("/users", userRoutes);
app.use("/comments", commentRoutes);

module.exports = app;



