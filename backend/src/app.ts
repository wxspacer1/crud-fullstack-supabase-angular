import express from "express";
import cors from "cors";
import productRoutes from "./routes/product.routes";
import { errorHandler } from "./middlewares/error.middleware";
import { notFound } from "./middlewares/notFound.middleware";

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (_req, res) => res.json({ ok: true, message: "API up" }));
app.use("/api/products", productRoutes);

app.use(notFound);
app.use(errorHandler);

export default app;
