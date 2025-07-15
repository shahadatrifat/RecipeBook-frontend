import React, { useEffect, useState } from "react";
import { Link } from "react-router";
import Loading from "../components/Loading";
import { Bounce, Slide, Zoom } from "react-awesome-reveal";

const AllRecipe = () => {
  //
  const [recipes, setRecipes] = useState([]);
  const [filteredRecipes, setFilteredRecipes] = useState([]);
  const [sortOrder, setSortOrder] = useState(""); // "az" or "za"
  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetch("https://recipe-book-backend-ten.vercel.app/recipes")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data);
        setFilteredRecipes(data);
        setLoading(false);
      });
  }, []);
  useEffect(() => {
    let tempRecipes = [...recipes];

    // Filter by cuisine
    if (selectedCuisine !== "All") {
      tempRecipes = tempRecipes.filter(
        (recipe) => recipe.cuisine === selectedCuisine
      );
    }

    // Sort by title
    if (sortOrder === "az") {
      tempRecipes.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortOrder === "za") {
      tempRecipes.sort((a, b) => b.title.localeCompare(a.title));
    }

    setFilteredRecipes(tempRecipes);
  }, [sortOrder, selectedCuisine, recipes]);
  if (loading) {
    return <Loading></Loading>;
  }
  return (
    <div>
      <section className="max-w-7xl mx-auto px-4 py-10">
        <h2 className="text-3xl font-bold  text-center">All Recipes</h2>
        <span className="block h-1 w-1/4 mb-6 mx-auto bg-orange-600"></span>
        <div className="flex flex-wrap justify-start gap-4 my-6">
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="select select-bordered"
          >
            <option value="">Sort by Title</option>
            <option value="az">A-Z</option>
            <option value="za">Z-A</option>
          </select>

          <select
            value={selectedCuisine}
            onChange={(e) => setSelectedCuisine(e.target.value)}
            className="select select-bordered"
          >
            <option value="All">All Cuisines</option>
            <option value="Italian">Italian</option>
            <option value="Mexican">Mexican</option>
            <option value="American">American</option>
            <option value="Indian">Indian</option>
            <option value="Other">Others</option>
          </select>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
          {filteredRecipes.map((recipe) => (
            <div
              key={recipe._id}
              className=" rounded-xl shadow-md overflow-hidden transition hover:shadow-xl"
            >
              <img
                src={recipe.image}
                alt={recipe.title}
                className="h-48 w-full object-cover"
              />
              <div className="p-4 space-y-2">
                <h3 className="text-xl font-semibold  ">{recipe.title}</h3>
                <p className="text-sm  ">Cuisine: {recipe.cuisine}</p>
                <p className="text-sm  ">Prep Time: {recipe.prepTime} mins</p>
                <p className="text-sm  ">
                  {" "}
                  {recipe.likes} people liked this recipe
                </p>
                <Link
                  to={`/recipes/${recipe._id}`}
                  className="inline-block mt-3 px-4 py-1 border border-orange-600 text-orange-600 rounded-full hover:bg-orange-600 hover:text-white text-sm transition"
                >
                  See Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default AllRecipe;
