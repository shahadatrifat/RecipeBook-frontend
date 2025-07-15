import React from "react";
import { CiHeart } from "react-icons/ci";
import { FcLike } from "react-icons/fc";
import { Link } from "react-router";
const RecipeCard = ({ recipe }) => {
  // console.log(recipe);
  // Destructure the recipe object to get the necessary properties
  const { title, image, cuisine, likes } = recipe;
  // const [liked, setLiked] = useState(false);
  return (
    <div className="max-w-sm mx-auto bg-white/10 backdrop-blur-lg rounded-3xl shadow-lg overflow-hidden border border-white/20 transition-transform hover:scale-[1.02] duration-300">
      <img className="w-96 h-96 object-cover" src={image} alt="Recipe" />
      <div className="p-6 space-y-3 ">
        <h2 className="text-xl font-semibold tracking-wide">{title}</h2>
        <p className="text-sm opacity-80">
          Cuisine: <span className="font-medium">{cuisine}</span>
        </p>
        <div className="flex gap-2 flex-wrap">
          <span className="px-3 py-1 bg-orange-600/80 rounded-full text-xs font-semibold">
            Dinner
          </span>
          <span className="px-3 py-1 bg-orange-600/80 rounded-full text-xs font-semibold">
            Vegan
          </span>
        </div>
        <div className="flex justify-between items-center pt-2">
          <span className="text-sm flex items-center font-medium opacity-90">
            <FcLike className="mr-1" size={20} />
            {likes} Likes
          </span>
          <Link to={`/recipes/${recipe._id}`}>
            <button className="text-orange-500 hover:text-orange-400 transition text-sm font-medium">
              View Details →
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
