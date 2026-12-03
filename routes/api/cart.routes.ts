import { Router } from "express";
import * as cartController from "../../controllers/cartController.ts";
const cartRouter = Router();

// /api/carts/:id
cartRouter.get("/:id", cartController.getCart);

export default cartRouter;
