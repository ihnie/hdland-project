const mongoose = require("mongoose");

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    roomArea: {
      type: Number,
    },
    address: {
      type: String,
      required: true,
    },
    city: {
      type: String,
    },
    district: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "District",
    },
    roomType: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "RoomType",
    },
    area: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Area",
    },
    amenities: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Amenity",
      },
    ],
    businessType: {
      type: String,
      enum: ["cho-thue", "ban"],
      default: "cho-thue",
    },
    images: [
      {
        type: String,
      },
    ],
    status: {
      type: String,
      enum: ["available", "rented"],
      default: "available",
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    postedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
    approvalStatus: {
      type: String,
      enum: ["approved", "pending", "rejected"],
      default: "approved",
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Property", propertySchema);
