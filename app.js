const express = require("express");
const app = express();
const port = 3000;
const userRoutes = require("./routes/user.routes");
const productRoutes = require("./routes/product.routes");
const cartRoutes = require("./routes/cart.routes");

app.use("/users", userRoutes);
app.use("/products", productRoutes);
app.use("/cart", cartRoutes);

app.listen(port, () => {
  console.log(`Server is running on ${port}`);
});
