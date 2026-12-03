import { Router } from "express";
import * as productsController from "../../controllers/productController.ts";
const productRouter = Router();

// /api/products/
productRouter.get("/:slug", productsController.getOneBySlug);

export default productRouter;
