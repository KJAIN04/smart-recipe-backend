const express= require("express");
const cors= require("cors");
const dotenv= require("dotenv");
const {errorHandler}= require("./middleware/errorHandler");

dotenv.config();
const app=express();

app.use(cors());
app.use(express.json());
const recipeRoutes= require("./routes/recipeRoutes");
app.use("/api",recipeRoutes);
app.use(errorHandler);

const PORT= process.env.PORT || 5000;
app.listen(PORT, ()=> console.log(`Server is running on port: ${PORT}`));