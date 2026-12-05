import { Router } from "express";
import * as cartController from "../../controllers/cartController.ts";
const cartRouter = Router();

// /api/carts/:id
cartRouter.get("/:id", cartController.getCart);
//TODO: falta implementar
// .post
// .patch
// .delete

export default cartRouter;
