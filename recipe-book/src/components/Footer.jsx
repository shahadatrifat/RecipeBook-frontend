import { FaFacebook, FaInstagram, FaTwitter, FaLinkedin } from "react-icons/fa";
import { Link } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-gray-900  hover:bg-gray-800 mt-10 text-gray-300 py-8 ">
      <div className="max-w-7xl mx-auto lg:mt-30 px-4  grid md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold text-orange-500 mb-3">RecipeBook</h3>
          <p>
            Discover, cook, and share your favorite recipes with us. Taste the
            luxury!
          </p>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-orange-400 mb-2">
            Contact
          </h4>
          <p>Email: info@recipebook.com</p>
          <p>Phone: +123-456-7890</p>
        </div>

        <div>
          <h4 className="text-lg font-semibold text-orange-400 mb-2">
            Follow Us
          </h4>
          <div className="flex gap-4 text-xl">
            <Link
              to="https://www.facebook.com/shahadat.hossain.rifat.770767/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaFacebook className="hover:text-orange-400 cursor-pointer" />
            </Link>
            <Link
              to="https://www.instagram.com/zazazawg/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaInstagram className="hover:text-orange-400 cursor-pointer" />
            </Link>
            <Link
              to="https://www.twitter.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaTwitter className="hover:text-orange-400 cursor-pointer" />
            </Link>
            <Link
              to="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin className="hover:text-orange-400 cursor-pointer" />
            </Link>
          </div>
        </div>
      </div>

      <div className="mt-6 text-center text-sm text-gray-500 border-t border-gray-700 pt-4">
        &copy; {new Date().getFullYear()} RecipeBook. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
