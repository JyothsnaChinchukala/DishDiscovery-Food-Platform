import { initializeDb } from "./src/config/db.js";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import foodRoutes from "./src/routes/foodRoutes.js";
import chefRoutes from "./src/routes/chefRoutes.js";
import cartRoutes from "./src/routes/cartRoutes.js";
dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static("uploads"));

const startServer = async () => {
  try {
    await initializeDb();

    app.use("/api/foods", foodRoutes);
    app.use("/api/chef/items", chefRoutes);
    app.use("/api/cart", cartRoutes);

    const port = process.env.PORT || 8000;
    app.listen(port, () => console.log(`Server running on port ${port}`));
  } catch (e) {
    console.error("Failed to start server:", e);
    process.exit(1);
  }
};

startServer();
