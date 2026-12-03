import * as productRepository from "../repositories/productRepository.ts";

interface PriceFilters {
  minPrice?: number | null;
  maxPrice?: number | null;
}

export async function getProductsByCategory(
  categoryId: number,
  filters: PriceFilters = {},
) {
  // Todo: migrar lógica al repositorio
  const products = await productRepository.findAll();

  // Aplicamos la lógica de filtrado
  const minPrice = filters.minPrice ?? -Infinity;
  const maxPrice = filters.maxPrice ?? Infinity;

  return products.filter((product) => {
    const belongsToCategory = product.categoryId === categoryId;
    const meetsMinPrice = product.price >= minPrice;
    const meetsMaxPrice = product.price <= maxPrice;

    return belongsToCategory && meetsMinPrice && meetsMaxPrice;
  });
}

export async function getProductById(productId: number) {
  const product = await productRepository.find(productId);
  if (!product) return product;

  return { ...product, price: product.price / 100 };
}

export async function getProductBySlug(slug: string) {
  const product = await productRepository.findBySlug(slug);
  if (!product) return product;

  return { ...product };
}
