import React, { use, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { FcGoogle } from "react-icons/fc";
import SocialLogin from "../components/SocialLogin";
import { AuthContext } from "../context/AuthContext";
import toast, { Toaster } from "react-hot-toast";

const Login = () => {
  const { userInfo } = use(AuthContext);
  // console.log(userInfo.user);
  const { loginUser, user, loading, setLoading } = userInfo;
  // console.log(loginUser);
  // console.log(createUser);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigation = useNavigate();
  const location = useLocation();
  const from = location.state?.from?.pathname || "/";

  // console.log("Redirecting from:", from);

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return toast.error("All fields required");

    try {
      await loginUser(email, password);
      toast.success("Login successful!");
      navigation(from, { replace: true });
    } catch (err) {
      console.error(err);
      toast.error("Failed to login. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card w-full max-w-md shadow-md bg-base-100">
        <form onSubmit={handleLogin} className="card-body">
          <h2 className="text-2xl font-bold text-center">Login</h2>

          <input
            type="email"
            name="email"
            placeholder="Email"
            className="input input-bordered w-full"
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="input input-bordered w-full"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="btn btn-primary w-full">Login</button>

          <div className="text-center text-sm mt-3">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-orange-500 hover:underline">
              Signup
            </Link>
          </div>

          <div className="divider">or</div>
          <SocialLogin />
        </form>
      </div>
    </div>
  );
};

export default Login;
