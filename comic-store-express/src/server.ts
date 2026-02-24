import express from 'express';
import mongoose from "mongoose";
import productRoutes from "./routes/product.routes.js";
import dotenv from "dotenv";

dotenv.config();
const app = express()
const port = process.env.PORT || 3000


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(express.static('public'));
const mongoUri = process.env.MONGO_URI;

app.set('view engine', 'ejs');
app.set('views', './src/views');

// 4. Controllo di sicurezza per TypeScript
if (!mongoUri) {
  throw new Error("Missing MONGO_URI in .env file!");
}

mongoose.connect(mongoUri)
  .then(() => console.log('Connected!'))
  .catch(err => console.log(err));


app.get('/', (req, res) => {
  res.render('home');
});

app.use("/products", productRoutes);
