const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
  {
    customerName:  { type: String, required: true, trim: true },
    phone:         { type: String, required: true, trim: true },
    address:       { type: String, required: true },
    city:          { type: String, required: true },
    items: [
      {
        product:  { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
        quantity: { type: Number, required: true, min: 1 },
        price:    { type: Number, required: true },
      },
    ],
    total:         { type: Number, required: true },
    paymentMethod: { type: String, default: "cod", enum: ["cod"] },
    status: {
      type: String,
      default: "pending",
      enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
    },
    notes: String,
  },
  { timestamps: true }
);

orderSchema.index({ status: 1, createdAt: -1 });

module.exports = mongoose.model("Order", orderSchema);
