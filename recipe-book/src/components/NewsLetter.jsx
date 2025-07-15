import { useState } from "react";
import { toast } from "react-hot-toast";

const Newsletter = () => {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();

    if (!email) {
      toast.error("Please enter your email!");
      return;
    }

    // You can integrate API here if you want to store emails
    toast.success(`Subscribed with ${email}`);
    setEmail("");
  };

  return (
    <section className="px-4 container  hover:shadow-2xl dark:bg-orange-600 text-white mx-auto mt-20  py-10 rounded-xl  bg-orange/5 backdrop-blur-lg border shadow-md border-black/10 dark:border-white/20 text-center">
      <h2 className="text-3xl font-bold mb-4 ">Join Our Newsletter</h2>
      <p className=" mb-6">
        Get exclusive recipes, tips, and updates directly to your inbox!
      </p>
      <form
        onSubmit={handleSubscribe}
        className="flex bg-transparent  flex-col md:flex-row justify-center items-center gap-4"
      >
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="px-4 py-2 w-64 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition"
        />
        <button
          type="submit"
          className="bg-orange-600 text-white px-6 py-2 rounded-md hover:bg-orange-700 transition"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default Newsletter;
