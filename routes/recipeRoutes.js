const express=require("express");
const { getRecipes, getRecipeById } = require("../controllers/recipeController");
const router= express.Router();


router.get("/recipes",getRecipes);
router.get("/recipes/:id", getRecipeById);

module.exports=router;