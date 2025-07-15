import React, { use, useState } from "react";
import { useLoaderData, useNavigate } from "react-router";
import { AuthContext } from "../context/AuthContext";
import { FaHeart, FaPen, FaSearch } from "react-icons/fa";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { IoIosArrowRoundBack } from "react-icons/io";

const RecipeDetails = () => {
  const recipeDetails = useLoaderData();
  const [likes, setLikes] = useState(recipeDetails?.likes || 0);

  const { userInfo } = use(AuthContext);
  const navigate = useNavigate();
  const { user } = userInfo;
  const authorData = recipeDetails?.user || {};

  const email = recipeDetails?.user?.email;

  if (!user) {
    navigate("/login");
  }

  const handleLike = () => {
    if (user.email === email) {
      Swal.fire({
        icon: "error",
        title: "You can not like your own recipe",
        showConfirmButton: false,
        timer: 1500,
      });
      return;
    }

    const updatedLikes = likes + 1;

    fetch(`https://recipe-book-backend-ten.vercel.app/recipes/${recipeDetails?._id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ likes: updatedLikes }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount > 0) {
          toast.success("Liked successfully");
          setLikes(updatedLikes);
        }
      });
  };

  return (
    <div>
      <h2 className="container mx-auto text-4xl text-orange-500 font-bold text-center mt-10">
        Recipe Details
      </h2>
      <span className="block h-1 mt-1 w-1/11  mb-6 mx-auto bg-orange-600"></span>

      <button
        className="text-orange-500 mt-10 mb-1 container mx-auto flex items-center hover:text-orange-400 transition text-sm font-medium"
        onClick={() => window.history.back()}
      >
        <IoIosArrowRoundBack size={20} />
        Back to previous page
      </button>

      <div className="container mx-auto px-4 rounded-2xl py-10 bg-black/8 backdrop-blur-lg">
        {authorData && (
          <div className="flex items-center gap-4 mt-6 rounded-xl">
            <img
              src={authorData?.photoURL}
              alt={authorData?.displayName}
              className="w-14 h-14 p-1 rounded-full object-cover border border-orange-500"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{authorData?.displayName}</h3>
                <p className="flex items-center gap-1 text-sm text-orange-500">
                  <FaPen className="text-orange-600" size={13} /> _(Author)
                </p>
              </div>
              <p className="text-sm">{authorData?.email}</p>
            </div>
          </div>
        )}

        <div className="py-4">
          <div className="grid md:grid-cols-2 gap-6 items-start">
            <img
              src={recipeDetails?.image}
              alt={recipeDetails?.title}
              className="rounded-lg w-full h-auto"
            />

            <div>
              <h2 className="text-3xl font-bold mb-4">
                {recipeDetails?.title}
              </h2>
              <p>
                Cuisine:{" "}
                <span className="font-semibold">{recipeDetails?.cuisine}</span>
              </p>
              <p>Prep Time: {recipeDetails?.prepTime} mins</p>
              <p>Categories: {(recipeDetails?.categories || []).join(", ")}</p>

              <div className="flex items-center mt-4 gap-1">
                <button
                onClick={handleLike}
                className={`flex items-center gap-2 text-lg  ${
                  likes > recipeDetails?.likes
                    ? "text-red-600"
                    : "text-gray-600 hover:text-red-500"
                }`}
              >
                <FaHeart size={25} />
                 
              </button>
              <p>{likes} People interested in this recipe</p>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <h3 className="text-xl font-semibold mb-2">Ingredients</h3>
            <ul className="list-disc ml-6">
              {(recipeDetails?.ingredients || []).map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold mt-6 mb-2">Instructions</h3>
            <ul className="list-decimal ml-6">
              {(recipeDetails?.instructions || []).map((step, idx) => (
                <li key={idx}>{step}</li>
              ))}
            </ul>
          </div>

          <button className="text-orange-500 mx-auto mt-10 flex items-center hover:text-orange-400 transition font-medium">
            <a
              className="flex items-center"
              href={`https://www.google.com/search?q=${recipeDetails?.title}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaSearch size={15} /> Search on Google
            </a>
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;
