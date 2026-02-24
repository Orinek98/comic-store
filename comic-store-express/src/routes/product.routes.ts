import { Router } from "express";
import { createProduct, getAllProducts, getProductById } from "../controllers/product.controller.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const products = await getAllProducts();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: (error as Error).message });
  }
});

router.get("/show", async (req, res) => {
  try {
    const products = await getAllProducts();
    // Renderizza 'products.ejs' e passa l'array dei prodotti
    res.render("product/all-products", { listaProdotti: products });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Errore";
    res.status(500).send(message);
  }
});

router.get("/edit/:id", async (req, res) => {
  try {
    const product = await getProductById(req.params.id);
    if (!product) return res.status(404).send("Prodotto non trovato");
    
    // Renderizziamo il file dentro la sottocartella products
    console.log(product.images);
    res.render("product/edit-product", { product });
  } catch (error) {
    res.status(500).send("Errore nel recupero del prodotto");
  }
});

router.get("/add", (req, res) => {
  console.log("Products page requested");
  res.render("product/add-product");
});

router.post("/add", async (req, res) => {
  try {
    const data = req.body;

    // Gestione Array di Immagini: trasformiamo la stringa "url1, url2" in un vero array
    if (data.images) {
      data.images = data.images.split(",").map((url: string) => url.trim());
    } else {
      data.images = [];
    }

    // Creazione del prodotto usando il modello base (Mongoose userà __t per capire il discriminator)
    await createProduct(data); 
    res.status(302).redirect("/products/show");;
  } catch (error) {
    res.status(400).json({ error: (error as Error).message });
  }
});

router.post("/add", async (req, res) => {
    try {
        const data = req.body;

        // Pulizia e formattazione Array Immagini
        if (data.images && typeof data.images === 'string') {
            data.images = data.images.split(",")
                .map((img: string) => img.trim())
                .filter((img: string) => img !== "")
                .map((img: string) => img.startsWith('http') ? img : `https://${img}`);
        } else {
            data.images = [];
        }

        // Creazione tramite modello Base (Mongoose gestisce il discriminator con __t)
        await createProduct(data);

        res.redirect("/products/show");
    } catch (error) {
        console.error(error);
        res.status(400).send("Errore nella creazione: " + (error as Error).message);
    }
});


export default router;