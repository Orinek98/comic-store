import { Schema, model } from "mongoose";

const baseOptions = {
  discriminatorKey: 'category', // Questo campo dirà a Mongoose di che tipo è il prodotto
  collection: 'products',   // Forza Mongoose a salvare tutto in questa singola collezione
  timestamps: true          // Aggiunge in automatico createdAt e updatedAt
};

const ProductSchema = new Schema({
  name: { type: String, required: true },
  sku: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  stock: { type: Number, default: 0, min: 0 },
  images: [{ type: String }] // Array di URL immagini
}, baseOptions);

const Product = model('Product', ProductSchema);

// -----------------------------
// COMIC BOOK
// -----------------------------
const ComicBook = Product.discriminator('comic_book', new Schema({
  details: {
    publisher: { type: String, required: true },
    author: { type: String },
    pages: { type: Number },
    format: { type: String, enum: ['Paperback', 'Hardcover', 'Digital'] },
    color: { type: String, enum: ['Color', 'Black & White'] },
    size: { type: String },
    type: { type: String, enum: ['Manga', 'Comic', 'European','Graphic Novel'] },
    //condition: { type: String, enum: ['Mint', 'Near Mint', 'Used'] }
  }
}));

// -----------------------------
// TCG CARD
// -----------------------------
const Card = Product.discriminator('card', new Schema({
  details: {
    game: { type: String, required: true },
    expansion: { type: String },
    rarity: { type: String },
    foil: { type: Boolean, default: false }
  }
}));

// -----------------------------
// ACTION FIGURE
// -----------------------------
const ActionFigure = Product.discriminator('action_figure', new Schema({
  details: {
    brand: { type: String, required: true },
    scale: { type: String },
    height_cm: { type: Number }
  }
}));

export { Product, ComicBook, Card, ActionFigure };