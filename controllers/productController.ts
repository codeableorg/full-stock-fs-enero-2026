import type { Request, Response } from "express";
import * as productService from "../services/productService.ts";
import { AppError } from "../utils/errorUtils.ts";

export async function renderProduct(req: Request, res: Response) {
  const { id } = req.params;

  const product = await productService.getProductById(Number(id));

  if (!product) {
    throw new AppError("Producto no encontrado", 404);
  }

  res.render("product", { product });
}

export async function getOneBySlug(
  req: Request<{ slug: string }>,
  res: Response,
) {
  const { slug } = req.params;

  const product = await productService.getProductBySlug(slug);

  if (!product) {
    return res.json({ error: "Producto no encontrado" });
  }

  return res.json({ data: product });
}
