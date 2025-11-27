// products.ts

// Define the product type
interface verifyText {
  description: string;
  additionalInformation: string;
}
export const textData = {
  description:
    "Embodying the raw, wayward spirit of rock  roll, the Kilburn portable active stereo speaker takes the unmistakable look andsound of Marshall, unplugs the chords, and takes the show on the road.",
  additionalInformation:
    "              Weighing in under 7 pounds, the Kilburn is a lightweight piece of vintage styled engineering. Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, stout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound that is both articulate and pronounced. The analogue knobs allow you to fine tune the controls to your personal preferences while the guitar-influenced leather strap enables easy and stylish travel.",
} satisfies verifyText;
export interface Product {
  _id: number;
  name: string;
  price: number;
  image: string;
  reviews: number;
  stars: number;
  images: string[];
  description: string;
  tags: string[];
  category: string;
  sizes: string[];
  colors: string[];
  serialNumber: string;
  isFavourite?: boolean;
}
export interface sofaProduct {
  id: number;
  title: string;
  mainImage: string
  sideImages: string[];
  description: string;
  price: string;
  sizes: string[];
  colors: string[];
}

// Main product list
// export const products: Product[] = [
//   {
//     id: 1,
//     name: "Asgaard Sofa",
//     price: 25000,
//     image: "../public/images/Asgaard sofa 1.png",
//     reviews: 1200,
//     stars: 4.2,
//     description:
//       "A luxurious and comfortable sofa designed for modern living rooms. Crafted with high-quality materials for long-lasting durability.",
//     tags: ["sofa", "luxury", "living room", "modern"],
//     category: "Furniture",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     serialNumber: "ASG-001",
//     isFavourite: false,
//   },
//   {
//     id: 2,
//     name: "Bella Chair and Table",
//     price: 15000,
//     image: "../public/images/Bella chair and table 1.png",
//     reviews: 600,
//     stars: 3.5,
//     description:
//       "Stylish chair and table set perfect for small spaces. Made with premium wood and cushioned seating for comfort.",
//     tags: ["chair", "table", "modern", "space-saving"],
//     category: "Furniture",
//     serialNumber: "BEL-002",
//     isFavourite: false,
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//   },
//   {
//     id: 3,
//     name: "Cloud Sofa Three Seater + Ottoman",
//     price: 55000,
//     image: "../public/images/Cloud sofa three seater + ottoman_3 1.png",
//     reviews: 800,
//     stars: 4.7,
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     description:
//       "A spacious three-seater sofa with a matching ottoman, designed for ultimate relaxation and comfort. Ideal for large living rooms.",
//     tags: ["sofa", "ottoman", "comfortable", "spacious"],
//     category: "Furniture",
//     serialNumber: "CLO-003",
//     isFavourite: false,
//   },
//   {
//     id: 4,
//     name: "Grain Coffee Table",
//     price: 12000,
//     image: "../public/images/Grain coffee table 1.png",
//     reviews: 1100,
//     stars: 4.1,
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     description:
//       "A rustic coffee table with a natural wood finish. A perfect piece for adding warmth to your living space.",
//     tags: ["coffee table", "rustic", "wooden", "living room"],
//     category: "Furniture",
//     serialNumber: "GRA-004",
//     isFavourite: false,
//   },
//   {
//     id: 5,
//     name: "Granite Dining Table with Chairs",
//     price: 45000,
//     image: "../public/images/Granite dining table with dining chair 1.png",
//     reviews: 500,
//     stars: 4.3,
//     description:
//       "Elegant dining table set with a granite top and matching chairs. Ideal for modern dining rooms and family gatherings.",
//     tags: ["dining table", "granite", "chairs", "modern"],
//     category: "Furniture",
//     serialNumber: "GRA-005",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     isFavourite: false,
//   },
//   {
//     id: 6,
//     name: "Granite Square Side Table",
//     price: 8000,
//     image: "../public/images/Granite square side table 1.png",
//     reviews: 4800,
//     stars: 4.6,
//     description:
//       "A sleek and stylish square side table made with high-quality granite, perfect for modern interiors.",
//     tags: ["side table", "granite", "modern", "compact"],
//     category: "Furniture",
//     serialNumber: "GRA-006",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     isFavourite: false,
//   },
//   {
//     id: 7,
//     name: "Kent Coffee Table",
//     price: 10000,
//     image: "../public/images/Kent coffee table 1.png",
//     reviews: 150,
//     stars: 3.9,
//     description:
//       "A minimalist coffee table with a clean design, perfect for contemporary spaces.",
//     tags: ["coffee table", "minimalist", "modern", "living room"],
//     category: "Furniture",
//     serialNumber: "KEN-007",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     isFavourite: false,
//   },
//   {
//     id: 8,
//     name: "Maya Sofa Three Seater",
//     price: 40000,
//     image: "../public/images/Maya sofa three seater 1.png",
//     reviews: 200,
//     stars: 4.0,
//     description:
//       "A stylish three-seater sofa with plush cushions, offering a perfect blend of comfort and design.",
//     tags: ["sofa", "comfortable", "modern", "living room"],
//     category: "Furniture",
//     serialNumber: "MAY-008",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     isFavourite: false,
//   },
//   {
//     id: 9,
//     name: "Outdoor Bar Table and Stool",
//     price: 20000,
//     image: "../public/images/Outdoor bar table and stool 1.png",
//     reviews: 250,
//     stars: 4.4,
//     description:
//       "Perfect for outdoor gatherings, this bar table set comes with matching stools and is designed to withstand the elements.",
//     tags: ["bar table", "outdoor", "stools", "gatherings"],
//     category: "Outdoor",
//     serialNumber: "OUT-009",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     isFavourite: false,
//   },
//   {
//     id: 10,
//     name: "Outdoor Sofa Set",
//     price: 35000,
//     image: "../public/images/Outdoor sofa set 1.png",
//     reviews: 300,
//     stars: 4.5,
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     description:
//       "A weather-resistant sofa set perfect for patios and outdoor lounges, offering comfort and style.",
//     tags: ["sofa set", "outdoor", "patio", "comfortable"],
//     category: "Outdoor",
//     serialNumber: "OUT-010",
//     isFavourite: false,
//   },
//   {
//     id: 11,
//     name: "Plain Console with Teak Mirror",
//     price: 18000,
//     image: "../public/images/Plain console with teak mirror 1.png",
//     reviews: 180,
//     stars: 3.8,
//     description:
//       "A minimalist console table with a teak mirror, adding an elegant touch to your entryway or living room.",
//     tags: ["console", "teak", "mirror", "minimalist"],
//     category: "Furniture",
//     serialNumber: "PLA-011",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     isFavourite: false,
//   },
//   {
//     id: 12,
//     name: "Reclaimed Teak Coffee Table",
//     price: 15000,
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     image: "../public/images/Reclaimed teak coffee table 1.png",
//     reviews: 400,
//     stars: 4.2,
//     description:
//       "A sustainable coffee table made from reclaimed teak wood, offering rustic charm and eco-friendly appeal.",
//     tags: ["coffee table", "reclaimed wood", "sustainable", "rustic"],
//     category: "Furniture",
//     serialNumber: "REC-012",
//     isFavourite: false,
//   },
//   {
//     id: 13,
//     name: "Reclaimed Teak Sideboard",
//     price: 30000,
//     image: "../public/images/Reclaimed teak Sideboard 1.png",
//     reviews: 450,
//     stars: 4.3,
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     description:
//       "A vintage sideboard crafted from reclaimed teak wood, perfect for storage and enhancing the aesthetic of your home.",
//     tags: ["sideboard", "reclaimed wood", "vintage", "storage"],
//     category: "Furniture",
//     serialNumber: "REC-013",
//     isFavourite: false,
//   },
//   {
//     id: 14,
//     name: "Rocket Single Seater",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     price: 12000,
//     image: "../public/images/Rocket single seater 1.png",
//     reviews: 350,
//     stars: 4.1,
//     description:
//       "A modern single seater chair with a sleek design, perfect for adding a touch of elegance to any room.",
//     tags: ["single seater", "modern", "comfortable", "chair"],
//     category: "Furniture",
//     serialNumber: "ROC-014",
//     isFavourite: false,
//   },
//   {
//     id: 15,
//     name: "Round Coffee Table Color 2",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     price: 14000,
//     image: "../public/images/Round coffee table_color 2 1.png",
//     reviews: 280,
//     stars: 4.0,
//     description:
//       "A stylish round coffee table that adds a contemporary vibe to your living room with its sleek design and color.",
//     tags: ["coffee table", "round", "modern", "living room"],
//     category: "Furniture",
//     serialNumber: "ROU-015",
//     isFavourite: false,
//   },
//   {
//     id: 16,
//     name: "SJP 0825",
//     price: 10000,
//     image: "../public/images/SJP_0825.png",
//     reviews: 220,
//     stars: 3.7,
//     description:
//       "A compact and stylish coffee table with a contemporary design. Ideal for small living rooms or offices.",
//     tags: ["coffee table", "compact", "stylish", "office"],
//     category: "Furniture",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     serialNumber: "SJP-016",
//     isFavourite: false,
//   },
//   {
//     id: 17,
//     name: "Trenton Modular Sofa 3",
//     price: 48000,
//     image: "../public/images/Trenton modular sofa_3 1.png",
//     reviews: 600,
//     stars: 4.5,
//     description:
//       "A modular sofa set that allows you to customize the seating arrangement for ultimate comfort and style.",
//     tags: ["sofa", "modular", "customizable", "living room"],
//     category: "Furniture",
//     serialNumber: "TRE-017",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     isFavourite: false,
//   },
// ];

// Optional second product list (e.g., for featured items, related items, etc.)
export const products_2: Product[] = [
  {
    id: 1,
    name: "Asgaard Sofa",
    price: 25000,
    image: "../public/images/Asgaard sofa 1.png",
    reviews: 1200,
    stars: 4.2,
    description:
      "A luxurious and comfortable sofa designed for modern living rooms. Crafted with high-quality materials for long-lasting durability.",
    tags: ["sofa", "luxury", "living room", "modern"],
    category: "Furniture",
    serialNumber: "ASG-001",
    isFavourite: false,
    sizes: ["L", "XL", "XS"],
    colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
  },
  {
    id: 2,
    name: "Bella Chair and Table",
    price: 15000,
    image: "../public/images/Bella chair and table 1.png",
    reviews: 600,
    stars: 3.5,
    sizes: ["L", "XL", "XS"],
    colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
    description:
      "Stylish chair and table set perfect for small spaces. Made with premium wood and cushioned seating for comfort.",
    tags: ["chair", "table", "modern", "space-saving"],
    category: "Furniture",
    serialNumber: "BEL-002",
    isFavourite: false,
  },
  {
    id: 3,
    name: "Cloud Sofa Three Seater + Ottoman",
    price: 55000,
    image: "../public/images/Cloud sofa three seater + ottoman_3 1.png",
    reviews: 800,
    stars: 4.7,
    description:
      "A spacious three-seater sofa with a matching ottoman, designed for ultimate relaxation and comfort. Ideal for large living rooms.",
    tags: ["sofa", "ottoman", "comfortable", "spacious"],
    category: "Furniture",
    sizes: ["L", "XL", "XS"],
    colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
    serialNumber: "CLO-003",
    isFavourite: false,
  },
  {
    id: 4,
    name: "Grain Coffee Table",
    price: 12000,
    image: "../public/images/Grain coffee table 1.png",
    reviews: 1100,
    stars: 4.1,
    sizes: ["L", "XL", "XS"],
    colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
    description:
      "A rustic coffee table with a natural wood finish. A perfect piece for adding warmth to your living space.",
    tags: ["coffee table", "rustic", "wooden", "living room"],
    category: "Furniture",
    serialNumber: "GRA-004",
    isFavourite: false,
  },
];
// export const products_3: Product[] = [
//   {
//     id: 1,
//     name: "OutDoor Sofa Set",
//     price: 25000,
//     image: "../public/images/Outdoor sofa set 1.png",
//     reviews: 1200,
//     stars: 4.2,
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     description:
//       "A luxurious and comfortable sofa designed for modern living rooms. Crafted with high-quality materials for long-lasting durability.",
//     tags: ["sofa", "luxury", "living room", "modern"],
//     category: "Furniture",
//     serialNumber: "ASG-001",
//     isFavourite: false,
//   },
//   {
//     id: 2,
//     name: "Granite dining table with chair",
//     price: 15000,
//     image: "../public/images/Granite dining table with dining chair 1.png",
//     reviews: 600,
//     stars: 3.5,
//     description:
//       "Stylish chair and table set perfect for small spaces. Made with premium wood and cushioned seating for comfort.",
//     tags: ["chair", "table", "modern", "space-saving"],
//     category: "Furniture",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     serialNumber: "BEL-002",
//     isFavourite: false,
//   },
//   {
//     id: 3,
//     name: "Outdoor bar table",
//     price: 55000,
//     image: "../public/images/Outdoor bar table and stool 1.png",
//     reviews: 800,
//     stars: 4.7,
//     description:
//       "A spacious three-seater sofa with a matching ottoman, designed for ultimate relaxation and comfort. Ideal for large living rooms.",
//     tags: ["sofa", "ottoman", "comfortable", "spacious"],
//     category: "Furniture",
//     serialNumber: "CLO-003",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     isFavourite: false,
//   },
//   {
//     id: 4,
//     name: "Plain console with teak mirror",
//     price: 12000,
//     image: "../public/images/Plain console with teak mirror 1.png",
//     reviews: 1100,
//     stars: 4.1,
//     description:
//       "A rustic coffee table with a natural wood finish. A perfect piece for adding warmth to your living space.",
//     tags: ["coffee table", "rustic", "wooden", "living room"],
//     category: "Furniture",
//     serialNumber: "GRA-004",
//     sizes: ["L", "XL", "XS"],
//     colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
//     isFavourite: false,
//   },
// ];

export const asgaardSofa = {
  id: 1,
  title: "Asgaard sofa",
  mainImage: "../../public/images/Asgaard sofa 1.png",
  sizes: ["L", "XL", "XS"],
  colors: ["rgb(129, 109, 250)", "black", "rgb(205, 186, 123)"],
  sideImages: [
    "../../public/images/Outdoor sofa set 2.png",

    "../../public/images/Outdoor sofa set_2 1.png",

    "../../public/images/Maya sofa three seater 1.png",

    "../../public/images/Stuart sofa 1.png",
  ],
  price: "Rs. 250,000.00",
  description:
    "Setting the bar as one of the loudest speakers in its class, the Kilburn is a compact, shout-hearted hero with a well-balanced audio which boasts a clear midrange and extended highs for a sound",
} satisfies sofaProduct;

export const Images = [
  "../../public/images/Maya sofa three seater (1) 1.png",
  "../../public/images/Kent coffee table 1.png",
  "../../public/images/Asgaard sofa 2.png",
  "../../public/images/Grain coffee table 1.png",
];
