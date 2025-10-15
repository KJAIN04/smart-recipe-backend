const mongoose = require("mongoose");
const recipeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  recipeId: { type: Number, required: true },
  title: { type: String, required: true },
  image: String,
  ingredients: [String],
}, { timestamps: true });

module.exports = mongoose.model("Recipe", recipeSchema);
