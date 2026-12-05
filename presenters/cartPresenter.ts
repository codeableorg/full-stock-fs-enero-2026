import type { HydrateCart } from "../services/cartService.ts";

export function toCartApi(cart: HydrateCart) {
  return {
    id: cart.id,
    items: cart.items.map(({ product, quantity, lineTotal }) => ({
      id: product.id,
      quantity: quantity,
      lineTotal: lineTotal,
      product: { ...product },
    })),
    totalQuantity: cart.totalQuantity,
    totalPrice: cart.totalPrice,
  };
}

export function toCartView(cart: HydrateCart | null | undefined) {
  if (!cart) return { cartItems: [], total: 0 };

  return {
    cartItems: cart.items.map(({ product, quantity }) => ({
      productId: product.id,
      name: product.name,
      imgSrc: product.imgSrc,
      alt: product.description,
      price: product.price / 100,
      quantity,
    })),
    total: cart.totalPrice / 100,
  };
}
