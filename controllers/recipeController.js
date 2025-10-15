const axios= require("axios");
const asyncHandler= require("express-async-handler");

// @desc GET recipes based on ingredients
// @route GET /api/recipes
// @access PUBLIC
const getRecipes= asyncHandler(async (req,res)=>{
    const {ingredients}= req.query;
    const apiKey= process.env.SPOONACULAR_API_KEY;
    const response= await axios.get(`https://api.spoonacular.com/recipes/findByIngredients`,
    {
      params: {
        ingredients,
        number: 5,
        apiKey,
      },
    });

    res.json(response.data);
});

// @desc GET detailed recipe info by ID
// @route GET /api/recipes/:id
// @access PUBLIC
const getRecipeById = asyncHandler(async (req, res) => {
  const { id } = req.params;
  const apiKey = process.env.SPOONACULAR_API_KEY;

  const response = await axios.get(
    `https://api.spoonacular.com/recipes/${id}/information`,
    {
      params: { apiKey },
    }
  );

  res.json(response.data);
});

module.exports={getRecipes, getRecipeById};