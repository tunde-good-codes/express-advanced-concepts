require("dotenv").config();
const express = require("express");
const app = express();
const connectDB = require("./database/db");
const productRoutes = require("./routes/productRoutes");
const bookRoutes = require("./routes/bookRoutes");
const { configureCors } = require("./confiq/corsConfig");
const { globalErrorHandler } = require("./middleware/ErrorHandler");
const { urlVersioning } = require("./middleware/apiVersioning");
const { createBasicRateLimiter } = require("./middleware/rateLimiter");
const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

const itemRoutes = require("./routes/itemRouter");
const { requestLogger, addTimeStamp } = require("./middleware/customMiddleware");

// Middlewares

app.use(requestLogger);
app.use(addTimeStamp);
app.use(configureCors());
app.use(globalErrorHandler);
app.use(createBasicRateLimiter(40, 15 * 60 * 1000)); // 40 requests in 15 minutes
app.use(express.json());

app.use( urlVersioning("v1"));
app.use("/items/v1", itemRoutes);

// Routes
app.use("/api/v1/products", productRoutes);
app.use("/api/v1/books", bookRoutes);

// Connect to DB, then start server
connectDB(MONGO_URI)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on PORT ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("Failed to connect DB:", err.message);
  });
