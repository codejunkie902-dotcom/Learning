require("dotenv").config();
const mongoose = require("mongoose");
const User     = require("../models/User");
const Product  = require("../models/Product");

const sampleProducts = [
  {
    name: "Embroidered Lawn 3-Piece Suit",
    description: "Beautiful embroidered lawn suit with matching dupatta. Perfect for summer wear. Machine washable and colorfast fabric.",
    price: 2800, originalPrice: 3500,
    category: "lawn", inStock: true, featured: true,
    tags: ["lawn", "summer", "embroidered", "3-piece"],
    images: [],
  },
  {
    name: "Pure Silk Fabric - 3 Meter",
    description: "Luxurious pure silk fabric ideal for formal wear and special occasions. Smooth texture with natural sheen.",
    price: 4500,
    category: "silk", inStock: true, featured: true,
    tags: ["silk", "formal", "luxury"],
    images: [],
  },
  {
    name: "Premium Cotton Unstitched - 3 Meter",
    description: "100% pure cotton fabric, breathable and comfortable. Ideal for daily wear. Available in multiple colors.",
    price: 1200, originalPrice: 1500,
    category: "cotton", inStock: true, featured: false,
    tags: ["cotton", "daily", "breathable"],
    images: [],
  },
  {
    name: "Wash & Wear Suit Fabric",
    description: "Easy-care wash and wear fabric. Wrinkle resistant and maintains shape. Perfect for office and everyday use.",
    price: 1800,
    category: "wash-n-wear", inStock: true, featured: true,
    tags: ["wash-n-wear", "office", "easy-care"],
    images: [],
  },
  {
    name: "King Size Bedsheet Set - 5 Piece",
    description: "Premium quality bedsheet set including 1 king bedsheet, 2 pillow covers, and 2 cushion covers. Soft and durable.",
    price: 3200, originalPrice: 4000,
    category: "bedsheets", inStock: true, featured: true,
    tags: ["bedsheets", "king-size", "5-piece"],
    images: [],
  },
  {
    name: "Printed Lawn Fabric - 3 Meter",
    description: "Trendy printed lawn fabric with vibrant floral design. Lightweight and breathable for summer.",
    price: 1600,
    category: "lawn", inStock: true, featured: false,
    tags: ["lawn", "printed", "floral"],
    images: [],
  },
];

async function seed() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("Connected to DB");

  // Create admin user
  const adminExists = await User.findOne({ email: process.env.ADMIN_EMAIL });
  if (!adminExists) {
    await User.create({ email: process.env.ADMIN_EMAIL, password: process.env.ADMIN_PASSWORD });
    console.log("✅ Admin user created:", process.env.ADMIN_EMAIL);
  } else {
    console.log("ℹ️  Admin already exists");
  }

  // Seed products
  await Product.deleteMany({});
  await Product.insertMany(sampleProducts);
  console.log(`✅ ${sampleProducts.length} sample products seeded`);

  await mongoose.disconnect();
  console.log("Done!");
  process.exit(0);
}

seed().catch((err) => { console.error(err); process.exit(1); });
