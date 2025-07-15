import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";

const AddRecipe = () => {
  const { userInfo } = useContext(AuthContext);
  const { user } = userInfo;

  // console.log(user);
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const recipeData = Object.fromEntries(formData);
    // console.log(recipeData);
    // add like count
    recipeData.likes = 0; // Initialize likes to 0
    recipeData.instructions = formData
      .get("instructions")
      .split("\n")
      .map((instruction) => instruction.trim())
      .filter((instruction) => instruction);

    recipeData.title = formData.get("title");
    // Get categories as an array
    // Assuming categories are checkboxes, we can get them as an array
    const categories = formData.getAll("categories");
    recipeData.categories = categories;
    recipeData.image = formData.get("image");
    recipeData.prepTime = parseInt(formData.get("prepTime"), 10);
    recipeData.ingredients = formData
      .get("ingredients")
      .split("\n")
      .map((ingredient) => ingredient.trim())
      .filter((ingredient) => ingredient);
    recipeData.cuisine = formData.get("cuisine");
    recipeData.user = user;
    // console.log(user)

    // Submit the recipeData to your API or state management
    fetch("https://recipe-book-backend-ten.vercel.app/recipes", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(recipeData),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.insertedId) {
          Swal.fire({
            title: "Recipe added successfully",
            icon: "success",
            draggable: true,
          });
          e.target.reset(); // Reset the form
        } else {
          alert("Failed to add recipe: " + data.message);
        }
        // console.log(data);
      })
      .catch((error) => {
        console.error("Error:", error);
      });
  };
  return (
    <div className=" mt-10 mx-auto p-6  container  rounded-md shadow-md">
      <h2 className="text-3xl font-bold text-center mb-6">Add a New Recipe</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="image"
          type="text"
          placeholder="Image URL"
          className="input input-bordered w-full"
          required
        />
        <input
          name="title"
          type="text"
          placeholder="Recipe Title"
          className="input input-bordered w-full"
          required
        />
        <textarea
          name="ingredients"
          placeholder="Ingredients"
          className="textarea textarea-bordered w-full"
          required
        />
        <textarea
          name="instructions"
          placeholder="Instructions"
          className="textarea textarea-bordered w-full"
          required
        />

        <select name="cuisine" className="select select-bordered w-full">
          <option>Italian</option>
          <option>Mexican</option>
          <option>Indian</option>
          <option>Chinese</option>
          <option>Other</option>
        </select>

        <input
          name="prepTime"
          type="number"
          placeholder="Preparation Time (min)"
          className="input input-bordered w-full"
          required
        />

        <div className="flex flex-wrap gap-4">
          {["Breakfast", "Lunch", "Dinner", "Dessert", "Vegan"].map((cat) => (
            <label key={cat} className="flex items-center gap-2">
              <input
                type="checkbox"
                name="categories"
                value={cat}
                className="checkbox"
              />
              <span>{cat}</span>
            </label>
          ))}
        </div>

        <button type="submit" className="btn  w-full">
          Add Recipe
        </button>
      </form>
    </div>
  );
};

export default AddRecipe;
