import { Link } from "react-router";
import { useContext } from "react";
import SocialLogin from "../components/SocialLogin";
import { AuthContext } from "../context/AuthContext";
import { updateProfile } from "firebase/auth";
import { auth } from "../Firebase/firebase.config";
import toast from "react-hot-toast";



const Register = () => {
  const {userInfo} = useContext(AuthContext);
  console.log(userInfo);
  const {user, createUser,loading,setLoading} = userInfo;
  console.log(user);
  
  // console.log(createUser);
  

  const handleRegister = async (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const photo = form.photo.value;
    console.log(name, email, password, photo);

    // Basic validation
    // if (!name || !email || !password) return toast.error("Fill all required fields");
    // // Password validation
    // if (password.length < 6) return toast.error("Password must be at least 6 characters long");
    // if (!/[a-z]/.test(password)) return toast.error("Password must contain at least one lowercase letter");
    // if (!/[A-Z]/.test(password)) return toast.error("Password must contain at least one uppercase letter");
    // if (!/[0-9]/.test(password)) return toast.error("Password must contain at least one number");
    // console.log(form);
    // Firebase registration logic here
   try {
       await createUser(email, password);
       // update profile with name and photo URL
       await updateProfile(auth.currentUser, {
           displayName: name,
           photoURL: photo
       });
       toast.success("User profile updated");
       setLoading(false);
   } catch (error) {
       toast.error(error.message);
   }
}
  // Create user in the database
  if (user) {
    fetch("https://server-recipe-book-theta.vercel.app/users", {
        method: "POST",
        headers: {
            "content-type": "application/json",
        },
        body: JSON.stringify(user),
    })
    .then((res) => res.json())
    .then((data) => {
        console.log(data);
        // update profile with name and photo URL
        updateProfile(auth.currentUser, {
            displayName: user.name,
            photoURL: user.photo
        });
    })
    .then(() => {
        toast.success("User profile updated");
    })
    .catch((error) => {
        toast.error( error.message);
    });
  }
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <div className="card w-full max-w-md shadow-md bg-base-100">
        <form onSubmit={handleRegister} className="card-body">
          <h2 className="text-2xl font-bold text-center">Register</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            className="input input-bordered w-full"
            
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="input input-bordered w-full"
            
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            className="input input-bordered w-full"
           
          />
          <input
            type="text"
            name="photo"
            placeholder="Photo URL"
            className="input input-bordered w-full"
            
          />

          <button className="btn btn-primary w-full">Register</button>

          <div className="text-center text-sm mt-3">
            Already have an account?{" "}
            <Link to="/login" className="text-orange-500 hover:underline">
              Login
            </Link>
          </div>

          <div className="divider">or</div>
          <SocialLogin ></SocialLogin>
        </form>
      </div>
    </div>
  );
};

export default Register;