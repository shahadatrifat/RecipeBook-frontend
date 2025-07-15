import { motion } from "framer-motion";

const TeamMember = ({ img, name, role }) => (
  <motion.div
    className=" bg-transparent backdrop:blur-lg p-6 rounded-xl shadow-md text-center"
    whileHover={{ scale: 1.05 }}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5 }}
  >
    <img src={img} alt={name} className="w-24 h-24 mx-auto rounded-full mb-4" />
    <h3 className="text-xl font-semibold">{name}</h3>
    <p className="text-sm text-gray-500">{role}</p>
  </motion.div>
);
const About = () => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 text-center ">
      <motion.h1
        className="text-5xl font-bold text-orange-600 mb-6"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        About RecipeBook <br />
        <p className="border-b-4 mt-1 max-w-3/12 mx-auto border-orange-600"></p>
      </motion.h1>

      <motion.p
        className="mb-10 text-lg leading-relaxed"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        At RecipeBook, we believe cooking is an art and food is a language of
        love. We've curated thousands of unique recipes for food enthusiasts
        around the world, connecting culinary passion with creativity.
      </motion.p>

      {/* Team Section */}
      <div className="mt-16">
        <h2 className="text-3xl font-bold mb-8 text-orange-600">
          Meet Our Team
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <TeamMember
            img="https://i.postimg.cc/wx5Y332H/huge-avatar.png"
            name="Ye"
            role="Founder & CEO"
          />
          <TeamMember
            img="https://i.postimg.cc/qR301L2C/Whats-App-Image-2025-07-14-at-13-06-35-bbb67e56.jpg"
            name="MF Doom"
            role="Head Chef & Curator"
          />
          <TeamMember
            img="https://i.postimg.cc/5t9S5Kdn/ab6761610000e5eb4293385d324db8558179afd9.jpg"
            name="Lancey"
            role="CTO & Developer"
          />
        </div>
      </div>

      {/* Timeline Section */}
      <motion.div
        className="mt-20 text-left"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="text-3xl font-bold mb-8 text-orange-600 text-center">
          Our Journey
        </h2>
        <ol className="relative border-l border-gray-300 dark:border-gray-700">
          <motion.li
            className="mb-10 ml-6"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <span className="absolute w-4 h-4 bg-orange-600 rounded-full -left-4 top-1"></span>
            <h3 className="text-lg font-semibold">Founded in 2022</h3>
            <p className="">
              We launched with a mission to redefine how people experience
              cooking online.
            </p>
          </motion.li>

          <motion.li
            className="mb-10 ml-6"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <span className="absolute w-4 h-4 bg-orange-600 rounded-full -left-4 top-1"></span>
            <h3 className="text-lg font-semibold">2023: 10k+ Recipes Shared</h3>
            <p className="">
              We achieved a milestone of 10,000 shared recipes from global chefs
              and home cooks.
            </p>
          </motion.li>

          <motion.li
            className="ml-6"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.3 }}
          >
            <span className="absolute w-4 h-4 bg-orange-600 rounded-full -left-4 top-1"></span>
            <h3 className="text-lg font-semibold">2024: Featured Worldwide</h3>
            <p className="  ">
              Recognized by top culinary magazines and growing an international
              community of food lovers.
            </p>
          </motion.li>
        </ol>
      </motion.div>
    </div>
  );
};

export default About;
