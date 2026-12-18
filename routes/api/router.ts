import { Router, json } from "express";
import categoryRouter from "./category.routes.ts";
import productRouter from "./product.routes.ts";
import cartRouter from "./cart.routes.ts";
import { errorApiHandler } from "../../middlewares/errorHandler.ts";

const apiRouter = Router();
apiRouter.use(json());

apiRouter.use("/categories", categoryRouter);
apiRouter.use("/products", productRouter);
apiRouter.use("/carts", cartRouter);

apiRouter.use((_req, res) => {
  res.status(404).json({ error: "Recurso no encontrado" });
});

apiRouter.use(errorApiHandler);

export default apiRouter;
