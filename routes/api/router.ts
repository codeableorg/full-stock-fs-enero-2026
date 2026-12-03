import { Router } from "express";
import categoryRouter from "./category.routes.ts";
import productRouter from "./product.routes.ts";
import cartRouter from "./cart.routes.ts";

const apiRouter = Router();

apiRouter.use("/categories", categoryRouter);
apiRouter.use("/products", productRouter);
apiRouter.use("/carts", cartRouter);
export default apiRouter;
