import React, { useEffect, useState } from 'react';
import { Link } from 'react-router';
import Loading from '../components/Loading';

const AllRecipe = () => {
    // 
    const [recipes, setRecipes] = useState([]);
    const [loading,setLoading] = useState(true);
    useEffect(() => {
        fetch('http://localhost:5000/recipes')
        .then(res => res.json())
        .then(data => {setRecipes(data);
            setLoading(false);
        });
    });
    if(loading){
        return <Loading></Loading>
    }
    
    console.log(recipes);
    return (
        <div>
           <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="text-3xl font-bold  text-center">All Recipes</h2>
      <span className='block h-1 w-1/4 mb-6 mx-auto bg-orange-600'></span>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {recipes.map(recipe => (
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
              <p className="text-sm  "> {recipe.likes} people liked this recipe</p>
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