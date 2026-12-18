import type { Request, Response } from "express";
import * as cartService from "../services/cartService.ts";
import { setCookie } from "../utils/cookieUtils.ts";
import { toCartApi, toCartView } from "../presenters/cartPresenter.ts";
import { AppError } from "../utils/errorUtils.ts";
// Función escrita con síntaxis flecha por fines educativos
// Se debería respetar el formato de escritura de funciones global
// Ver el resto de controllers.

export const renderCart = async (req: Request, res: Response) => {
  //Todo: remover luego de probar en SPA
  // const cart = req.cart || { items: [], total: 0 };
  // cart.total = cartService.calculateCartTotal(cart);

  res.render("cart", toCartView(req.cart));
};

export const getCart = async (req: Request, res: Response) => {
  const data = req.cart ? toCartApi(req.cart) : null;

  res.json({ data });
};

export const addItem = async (req: Request, res: Response) => {
  const { body } = req;
  const { productId } = body;
  const userId = req.user?.id;

  const cart = await cartService.addItem(
    req.cartId ?? null,
    Number(productId),
    userId ?? null,
  );

  if (!req.user && cart.id !== req.cartId) {
    setCookie(res, "cartId", cart.id);
  }
  res.redirect("/cart");
};

export async function addItemToCart(req: Request, res: Response) {
  const { productId, quantity } = req.body;

  const cart = await cartService.createItem(
    req.cartId ?? null,
    Number(productId),
    Number(quantity),
    req.user?.id ?? null,
  );

  if (!req.user && cart.id !== req.cartId) {
    setCookie(res, "cartId", cart.id);
  }

  const hydratedCart = await cartService.getCart(cart.id);
  const item = hydratedCart.items.find((item) => item.product.id === productId);

  return res.status(201).json({ data: { id: item?.product.id, ...item } });
}

export async function updateItemToCart(req: Request, res: Response) {
  const cartId = req.cartId;
  if (!cartId) throw new AppError("Carrito no encontrado", 404);

  const productId = Number(req.params.itemId);
  const { quantity } = req.body;

  await cartService.updateItemQuantity(cartId, productId, quantity);

  const hydratedCart = await cartService.getCart(cartId);
  const item = hydratedCart.items.find((item) => item.product.id === productId);

  return res.status(201).json({ data: { id: item?.product.id, ...item } });
}

export async function updateItem(req: Request, res: Response) {
  const { productId, action } = req.body;
  const cartId = req.cartId;

  if (cartId) {
    await cartService.updateItem(cartId, Number(productId), action);
  }

  res.redirect("/cart");
}

export async function deleteItemToCart(req: Request, res: Response) {
  const cartId = req.cartId;
  if (!cartId) throw new AppError("Carrito no encontrado", 404);

  const productId = Number(req.params.itemId);

  await cartService.deleteItem(cartId, productId);

  res.status(204).end();
}

export async function deleteItem(req: Request, res: Response) {
  const { productId } = req.body;
  const cartId = req.cartId;

  if (cartId) {
    await cartService.deleteItem(cartId, Number(productId));
  }

  res.redirect("/cart");
}

// function addToCart(cart, parsedProductId) {
//   const newCart = cart ? { ...cart } : { id: 1, items: [] };

//   const productItem = newCart.items.find(
//     (item) => item.productId === parsedProductId,
//   );

//   newCart.items = productItem
//     ? newCart.items.map((item) => {
//         if (item.productId === parsedProductId) {
//           return {
//             ...item,
//             quantity: item.quantity + 1,
//           };
//         }
//         return item;
//       })
//     : [...newCart.items, { productId: parsedProductId, quantity: 1 }];

//   return newCart;
// }
