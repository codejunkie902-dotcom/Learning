const mongoose = require("mongoose");
const slugify  = require("slugify");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String, required: [true, "Product name is required"], trim: true, maxlength: [200, "Name too long"],
    },
    slug: { type: String, unique: true, lowercase: true },
    description: { type: String, required: true, maxlength: 2000 },
    price: { type: Number, required: true, min: 0 },
    originalPrice: { type: Number, min: 0 },
    category: {
      type: String,
      required: true,
      enum: ["lawn", "silk", "cotton", "wash-n-wear", "bedsheets"],
    },
    images: [{ type: String }],
    inStock: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
    tags: [{ type: String, lowercase: true }],
  },
  { timestamps: true }
);

// Auto-generate slug from name
productSchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = slugify(this.name, { lower: true, strict: true });
  }
  next();
});

// Index for search
productSchema.index({ name: "text", description: "text", tags: "text" });
productSchema.index({ category: 1, featured: 1, createdAt: -1 });

module.exports = mongoose.model("Product", productSchema);
