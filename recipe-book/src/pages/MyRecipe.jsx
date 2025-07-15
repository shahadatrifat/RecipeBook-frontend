import React, { use, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Loading from "../components/Loading";
import { FaEdit } from "react-icons/fa";
import { FaTrashAlt } from "react-icons/fa";
import Swal from "sweetalert2";
import { Link } from "react-router";
const MyRecipe = () => {
  const { userInfo } = use(AuthContext);
  const user = userInfo.user;
  const [myRecipes, setMyRecipes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  useEffect(() => {
    if (!user) {
      return;
    }
    setIsLoading(true);
    fetch(`https://recipe-book-backend-ten.vercel.app/recipes/user/${user.email}`)
      .then((res) => res.json())
      .then((data) => {
        setMyRecipes(data);
        setIsLoading(false);
      })
      .catch((error) => {
        console.error("Fetch error:", error);
        setIsLoading(false);
      });
  }, [user?.email]);
  if (isLoading) {
    return <Loading></Loading>;
  }

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://recipe-book-backend-ten.vercel.app/recipes/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              setMyRecipes(myRecipes.filter((recipe) => recipe._id !== id));
              // console.log(data);
            }
          });
        Swal.fire({
          title: "Deleted!",
          text: "Your file has been deleted.",
          icon: "success",
        });
      }
    });
  };
  const handleUpdate = (e, id) => {
    e.preventDefault();
    const form = e.target;
    const updatedRecipe = {
      image: form.image.value,
      title: form.title.value,
      prepTime: form.prepTime.value,
      cuisine: form.cuisine.value,
      ingredients: form.ingredients.value.split("\n"),
    };
    fetch(`https://recipe-book-backend-ten.vercel.app/recipes/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedRecipe),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
            Swal.fire({
              icon: "success",
              title: "Recipe updated successfully",
              showConfirmButton: false,
              timer: 1500,
            });
          const updatedRecipes = myRecipes.map((recipe) => {
            if (recipe._id === id) {
              return { ...recipe, ...updatedRecipe };
            }
            return recipe;
          });
          setMyRecipes(updatedRecipes);
          form.reset();
          setSelectedRecipe(null);
        }
      })
      .catch((error) => {
        console.error("Fetch error:", error);
        Swal.fire({
          icon: "error",
          title: "Failed to update recipe",
          text: "Please try again later.",
        });
      });
  };
  // console.log('User email:', user?.email);
  return (
    <div className="text-center mx-auto container my-12">
      <h1 className="text-5xl font-bold text-orange-600 mb-4">My Recipes</h1>
      <p className="text-2xl mb-10">Manage your personal recipes here.</p>

      {myRecipes.length === 0 ? (
        <p className="">You haven't added any recipes yet.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {myRecipes.map((recipe) => (
            <div
              key={recipe._id}
              className=" border border-orange-500 p-4 rounded-xl shadow-md"
            >
              <img
                src={recipe.image}
                alt={recipe.title}
                className="w-full h-48 object-cover rounded-md mb-3"
              />
              <h2 className="text-xl font-semibold">{recipe.title}</h2>
              <p className="text-sm ">{recipe.cuisine}</p>
              <p className="mt-2 text-sm">
                {recipe.ingredients?.slice(0, 3).join(", ")}...
              </p>
              <p className="mt-2 text-sm">Prep Time: {recipe.prepTime} mins</p>
              <p className="mt-2 text-sm">Likes: {recipe.likes || 0}</p>
                <Link to={`/recipes/${recipe._id}`}>
                  <button className="text-orange-500 hover:text-orange-400 transition text-sm font-medium">
                    View Details →
                  </button>
                </Link>
              <div className="flex gap-2 mt-4">
                
                {/* The button to open modal */}
                <label
                  htmlFor={`update-modal-${recipe._id}`}
                  className="btn tooltip  bg-blue-500 px-3 py-2 rounded hover:bg-blue-600"
                  onClick={() => setSelectedRecipe(recipe)}
                  data-tip="Edit Recipe"
                >
                  <FaEdit />
                </label>

                {/* Put this part before </body> tag */}
                <input
                  type="checkbox"
                  id={`update-modal-${recipe._id}`}
                  className="modal-toggle"
                />
                {selectedRecipe && (
                  <div className="modal" role="dialog">
                    <div className="modal-box">
                      <h3 className="text-lg font-bold mb-4">
                        Update Recipe: {selectedRecipe.title}
                      </h3>
                      <form
                        onSubmit={(e) => handleUpdate(e, selectedRecipe._id)}
                      >
                        <label className="label flex justify-start">
                          Photo URL
                        </label>
                        <input
                          type="text"
                          name="image"
                          defaultValue={selectedRecipe.image}
                          className="input input-bordered w-full mb-2"
                        />
                        <label className="label flex justify-start">
                          Title
                        </label>
                        <input
                          type="text"
                          name="title"
                          defaultValue={selectedRecipe.title}
                          className="input input-bordered w-full mb-2"
                        />
                        <label className="label flex justify-start">
                          Prep Time
                        </label>
                        <input
                          type="text"
                          name="prepTime"
                          defaultValue={selectedRecipe.prepTime}
                          className="input input-bordered w-full mb-2"
                        />
                        <label className="label flex justify-start">
                          Cuisine
                        </label>
                        <input
                          type="text"
                          name="cuisine"
                          defaultValue={selectedRecipe.cuisine}
                          className="input input-bordered w-full mb-2"
                        />
                        <label className="label flex justify-start">
                          Ingredients
                        </label>
                        <textarea
                          name="ingredients"
                          defaultValue={selectedRecipe.ingredients.join("\n")}
                          className="textarea textarea-bordered w-full mb-2"
                        />

                        <div className="modal-action">
                          <button type="submit" className="btn btn-primary">
                            Update
                          </button>
                          <label
                            htmlFor={`update-modal-${selectedRecipe._id}`}
                            className="btn"
                          >
                            Close
                          </label>
                        </div>
                      </form>
                    </div>
                  </div>
                )}
                <button
                  className="bg-red-500 tooltip  px-3 py-2 rounded hover:bg-red-600"
                  onClick={() => handleDelete(recipe._id)}
                  data-tip="Delete Recipe"
                >
                  <FaTrashAlt />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyRecipe;
