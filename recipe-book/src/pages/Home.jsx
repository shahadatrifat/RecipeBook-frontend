import React, { useEffect, useState } from "react";
import Banner from "../components/Banner";
import { Typewriter } from "react-simple-typewriter";
import { Fade } from "react-awesome-reveal";
import { Link, useLoaderData } from "react-router";
import RecipeCard from "../components/RecipeCard";
import CountUp from "../../../counter/CountUp/CountUp";
import { FaUsers } from "react-icons/fa";
import { LuBookOpenText } from "react-icons/lu";
import { SlCalender } from "react-icons/sl";
import { MdOutlineStarBorderPurple500 } from "react-icons/md";
import { PiChefHat } from "react-icons/pi";
import Newsletter from "../components/NewsLetter";
const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const recipesInfo = useLoaderData();
  useEffect(() => {
  // Sort recipesInfo by likes descending and take top 8
  const topLikedRecipes = [...recipesInfo]
    .sort((a, b) => (b.likes || 0) - (a.likes || 0))
    .slice(0, 8);
  
  setRecipes(topLikedRecipes);
}, [recipesInfo]);

  
  console.log(recipesInfo);
  return (
    <div className="mt-10">
      <Fade cascade damping={0.1} duration={1000}>
        <div className="text-4xl text-orange-600 container mx-auto font-extrabold text-center">
          {" "}
          <Typewriter
            words={[
              "Savor the Story Behind Every Dish!",
              "Refined Recipes for Refined Tastes!",
              "Cook. Curate. Celebrate.!",
              "Where Recipes Become Legacies!",
            ]}
            loop={5}
            cursor
            cursorStyle="|"
            typeSpeed={60}
            deleteSpeed={40}
            delaySpeed={1500}
          />
        </div>
        <Banner></Banner>
        <div className="mt-10">
          <h2 className="text-3xl text-center text-orange-600 font-bold">
            Most Liked Recipes
          </h2>
          <p className="border-b border-3 border-orange-600 w-2/12 mx-auto"></p>
          <div className=" mt-5 container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Recipe cards go here */}
            {recipes.map((recipe) => (
              <RecipeCard key={recipe._id} recipe={recipe} />
            ))}
          </div>
          <Link to="/all-recipes">
            <button className=" block items-center mx-auto mt-6 px-6 py-2 text-sm font-semibold border border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white transition-all rounded-full">
              See All
            </button>
          </Link>
        </div>
        {/* statistics */}
        <div className="mt-15 w-3/4 mx-auto text-center grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <div className=" text-3xl font-bold bg-transparent backdrop-blur-lg p-4 rounded-lg shadow-lg flex flex-col items-center justify-center">
            <FaUsers size={40} className=" mb-1 text-orange-600" />
            <span className="flex">
              <CountUp
                from={0}
                to={1250}
                separator=","
                direction="up"
                duration={2}
                className=" font-bold text-3xl"
              />{" "}
              <p className="text-3xl font-bold">+</p>
            </span>
            <h2 className="font-light text-sm  ">Registered Users</h2>
          </div>
          <div className="text-3xl font-bold bg-transparent backdrop-blur-lg p-4 rounded-lg shadow-lg flex flex-col items-center justify-center">
            <LuBookOpenText size={40} className=" mb-1 text-orange-600" />
            <span className="flex">
              <CountUp
                from={0}
                to={32000}
                separator=","
                direction="up"
                duration={2}
                className=" font-bold text-3xl"
              />{" "}
              <p className="text-3xl font-bold">+</p>
            </span>
            <p className="font-light text-sm  ">Recipes Shared</p>
          </div>
          <div className="text-3xl font-bold bg-transparent backdrop-blur-lg p-4 rounded-lg shadow-lg flex flex-col items-center justify-center">
            <SlCalender size={40} className=" mb-1 text-orange-600" />
            <span className="flex">
              <CountUp
                from={0}
                to={5}
                separator=","
                direction="up"
                duration={2}
                className=" font-bold text-3xl"
              />{" "}
              <p className="text-3xl font-bold">+</p>
            </span>
            <h2 className="font-light text-sm">Years Running</h2>
          </div>
          <div className="text-3xl font-bold bg-transparent backdrop-blur-lg p-4 rounded-lg shadow-lg flex flex-col items-center justify-center">
            <MdOutlineStarBorderPurple500
              size={40}
              className=" mb-1 text-orange-600"
            />
            <span className="flex">
              <CountUp
                from={0}
                to={4800}
                separator=","
                direction="up"
                duration={2}
                className=" font-bold text-3xl"
              />{" "}
              <p className="text-3xl font-bold">+</p>
            </span>
            <h2 className="font-light text-sm">5-Star Ratings</h2>
          </div>
          <div className="text-3xl font-bold bg-transparent backdrop-blur-lg p-4 rounded-lg shadow-lg flex flex-col items-center justify-center">
            <PiChefHat size={40} className=" mb-1 text-orange-600" />
            <span className="flex">
              <CountUp
                from={0}
                to={850}
                separator=","
                direction="up"
                duration={2}
                className=" font-bold text-3xl"
              />{" "}
              <p className="text-3xl font-bold">+</p>
            </span>
            <h2 className="font-light text-sm">Pro Chefs Joined</h2>
          </div>
        </div>
        {/* Newsletter */}
        <Newsletter></Newsletter>
      </Fade>
    </div>
  );
};

export default Home;
