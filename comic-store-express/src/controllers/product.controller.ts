import { Product } from "../models/product.js";

function createProduct(data: any) {
  const { name, sku, price, stock, images, category, details } = data;
  let product;
  switch (category) {
    case "comic_book":
      product = new Product({
        name,
        sku,
        price,
        stock,
        images,
        category,
        details: {
          publisher: details.publisher,
          author: details.author,
          pages: details.pages,
          format: details.format,
          color: details.color,
          size: details.size,
          type: details.type,
        },
      });
      break;
    case "card":
      product = new Product({
        name,
        sku,
        price,
        stock,
        images,
        category,
        details: {
          game: details.game,
          expansion: details.expansion,
          rarity: details.rarity,
          foil: details.foil,
        },
      });
      break;
    case "action_figure":
      product = new Product({
        name,
        sku,
        price,
        stock,
        images,
        category,
        details: {
          brand: details.brand,
          scale: details.scale,
          height_cm: details.height_cm,
        },
      });
      break;
    default:
      throw new Error("Categoria non valida");
  }
  return product.save();
}

function getAllProducts() {
  return Product.find();
}

function getProductById(id: string) {
  return Product.findById(id);
}

export { createProduct, getAllProducts, getProductById };
