import { Router } from "express";
import * as cartController from "../../controllers/cartController.ts";
const cartRouter = Router();

// /api/carts/ el carrito del visitante o usuario actual, se resuelve por cookie
cartRouter.get("/", cartController.getCart);
//TODO: falta implementar
cartRouter.post("/items", cartController.addItemToCart);
cartRouter.patch("/items/:itemId", cartController.updateItemToCart);
// .delete

export default cartRouter;
