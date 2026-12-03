import { Router } from "express";
import categoryRouter from "./category.routes.ts";
import productRouter from "./product.routes.ts";

const apiRouter = Router();

apiRouter.use("/categories", categoryRouter);
apiRouter.use("/products", productRouter);
export default apiRouter;
