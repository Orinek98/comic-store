// models/mock-products.ts
import { Product } from './product.model';

export const DUMMY_PRODUCTS: Product[] = [
  // --- COMIC BOOKS ---
  {
    id: 'cb1',
    category: 'ComicBook',
    title: 'Spider-Man: L\'Ultima Caccia di Kraven',
    description: 'Uno dei capolavori assoluti della storia dell\'Uomo Ragno.',
    price: 18.00,
    cover: 'assets/images/book-cover/kraven.webp',
    author: 'J.M. DeMatteis',
    page: 160,
    publisher: 'Panini Comics',
    size: '17x26 cm',
    colors: 'Colori'
  },
  {
    id: 'cb2',
    category: 'ComicBook',
    title: 'Berserk - Collection 1',
    description: 'L\'inizio dell\'epica e oscura avventura di Gatsu.',
    price: 5.50,
    cover: 'assets/images/book-cover/berserk1.webp',
    author: 'Kentaro Miura',
    page: 224,
    publisher: 'Planet Manga',
    size: '13x18 cm',
    colors: 'Bianco e Nero'
  },
  {
    id: 'cb3',
    category: 'ComicBook',
    title: 'Watchmen',
    description: 'La graphic novel che ha ridefinito il concetto di supereroe.',
    price: 35.00,
    cover: 'assets/images/book-cover/watchmen.webp',
    author: 'Alan Moore',
    page: 416,
    publisher: 'DC Comics',
    size: '17x26 cm',
    colors: 'Colori'
  },
  {
    id: 'cb4',
    category: 'ComicBook',
    title: 'One Piece - Vol. 100',
    description: 'Un traguardo storico per la ciurma di Cappello di Paglia.',
    price: 4.30,
    cover: 'assets/images/book-cover/onepiece-100.jpg',
    author: 'Eiichiro Oda',
    page: 208,
    publisher: 'Star Comics',
    size: '11.5x17.5 cm',
    colors: 'Bianco e Nero'
  },
  {
    id: 'cb5',
    category: 'ComicBook',
    title: 'Batman: Il Ritorno del Cavaliere Oscuro',
    description: 'Un Bruce Wayne invecchiato torna a indossare il mantello.',
    price: 24.00,
    cover: 'assets/images/book-cover/darkknight.webp',
    author: 'Frank Miller',
    page: 224,
    publisher: 'DC Comics',
    size: '17x26 cm',
    colors: 'Colori'
  },
  {
    id: 'cb6',
    category: 'ComicBook',
    title: 'Dylan Dog - L\'Alba dei Morti Viventi',
    description: 'Il primissimo e storico numero dell\'Indagatore dell\'Incubo.',
    price: 4.90,
    cover: 'assets/images/book-cover/dylan-dog.jpg',
    author: 'Tiziano Sclavi',
    page: 96,
    publisher: 'Sergio Bonelli Editore',
    size: '16x21 cm',
    colors: 'Bianco e Nero'
  },
  {
    id: 'cb7',
    category: 'ComicBook',
    title: 'Saga - Vol. 1',
    description: 'Una space opera epica e cruda sulle vicende di due amanti.',
    price: 19.00,
    cover: 'assets/images/book-cover/saga1.jpg',
    author: 'Brian K. Vaughan',
    page: 168,
    publisher: 'Bao Publishing',
    size: '17x26 cm',
    colors: 'Colori'
  },
  {
    id: 'cb8',
    category: 'ComicBook',
    title: 'Naruto - Vol. 1',
    description: 'L\'inizio dell\'avventura del ninja ribelle del Villaggio della Foglia.',
    price: 5.20,
    cover: 'assets/covers/naruto1.jpg',
    author: 'Masashi Kishimoto',
    page: 192,
    publisher: 'Planet Manga',
    size: '11.2x17.5 cm',
    colors: 'Bianco e Nero'
  },

  // --- TCG (Trading Card Games) ---
  {
    id: 'tcg1',
    category: 'TCG',
    title: 'Charizard Set Base Holo',
    description: 'Carta olografica vintage, icona del collezionismo.',
    price: 350.00,
    cover: 'assets/cards/charizard.jpg',
    game: 'Pokémon'
  },
  {
    id: 'tcg2',
    category: 'TCG',
    title: 'Drago Bianco Occhi Blu',
    description: 'Edizione Leggenda del Drago Bianco Occhi Blu (LOB).',
    price: 120.00,
    cover: 'assets/images/book-cover/whiteblue.jpg',
    game: 'Yu-Gi-Oh!'
  },
  {
    id: 'tcg3',
    category: 'TCG',
    title: 'Black Lotus',
    description: 'La carta più potente e famosa di Magic, set Alpha.',
    price: 50000.00,
    cover: 'assets/images/book-cover/black.jpg',
    game: 'Magic: The Gathering'
  },
  {
    id: 'tcg4',
    category: 'TCG',
    title: 'Pikachu Illustrator',
    description: 'Replica della rarissima carta promozionale.',
    price: 15.00,
    cover: 'assets/cards/pikachu-ill.jpg',
    game: 'Pokémon'
  },
  {
    id: 'tcg5',
    category: 'TCG',
    title: 'Jace, the Mind Sculptor',
    description: 'Planeswalker iconico dal set Worldwake.',
    price: 45.00,
    cover: 'assets/cards/jace.jpg',
    game: 'Magic: The Gathering'
  },
  {
    id: 'tcg6',
    category: 'TCG',
    title: 'Mago Nero',
    description: 'La carta simbolo di Yugi Muto.',
    price: 25.00,
    cover: 'assets/cards/dark-magician.jpg',
    game: 'Yu-Gi-Oh!'
  },

  // --- ACTION FIGURES ---
  {
    id: 'af1',
    category: 'ActionFigure',
    title: 'Goku Super Saiyan Awakening',
    description: 'Action figure super snodata di Goku su Namecc.',
    price: 65.00,
    cover: 'assets/figures/goku-shf.jpg',
    brand: 'S.H. Figuarts (Bandai)',
    scale: '1/12',
    material: 'PVC / ABS'
  },
  {
    id: 'af2',
    category: 'ActionFigure',
    title: 'Iron Man Mark 85',
    description: 'Direttamente da Avengers: Endgame, con accessori LED.',
    price: 390.00,
    cover: 'assets/figures/ironman-hottoys.jpg',
    brand: 'Hot Toys',
    scale: '1/6',
    material: 'Diecast / PVC'
  },
  {
    id: 'af3',
    category: 'ActionFigure',
    title: 'Darth Vader (The Empire Strikes Back)',
    description: 'Dettagli incredibili con mantello in vero tessuto.',
    price: 28.00,
    cover: 'assets/figures/vader-blackseries.jpg',
    brand: 'Hasbro Black Series',
    scale: '1/12',
    material: 'PVC'
  },
  {
    id: 'af4',
    category: 'ActionFigure',
    title: 'Levi Ackerman',
    description: 'Figma snodabile con equipaggiamento per il movimento tridimensionale.',
    price: 85.00,
    cover: 'assets/images/book-cover/levi.webp',
    brand: 'Figma (Max Factory)',
    scale: 'Non in scala (ca. 15 cm)',
    material: 'PVC'
  },
  {
    id: 'af5',
    category: 'ActionFigure',
    title: 'Batman Hush',
    description: 'Figura iper-realistica dal capolavoro di Jim Lee.',
    price: 95.00,
    cover: 'assets/figures/batman-mafex.jpg',
    brand: 'Mafex (Medicom Toy)',
    scale: '1/12',
    material: 'PVC'
  },
  {
    id: 'af6',
    category: 'ActionFigure',
    title: 'Geralt of Rivia',
    description: 'Statica ultra dettagliata del famoso strigo.',
    price: 55.00,
    cover: 'assets/figures/geralt-darkhorse.jpg',
    brand: 'Dark Horse',
    scale: '1/8',
    material: 'PVC'
  }
];