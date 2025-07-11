import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import {
  createBrowserRouter,
  RouterProvider,
} from "react-router";
import MainLayout from './Layouts/MainLayout.jsx';
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import AllRecipe from './pages/AllRecipe.jsx';
import MyRecipe from './pages/MyRecipe.jsx';
import AddRecipe from './pages/AddRecipe.jsx';
import Login from './pages/Login.jsx';
import SignUp from './pages/SignUp.jsx';
import AuthProvider from './context/AuthProvider.jsx';
import ProfilePage from './pages/ProfilePage.jsx';
import UpdateProfile from './pages/UpdateProfile.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        loader:()=>fetch('http://localhost:5000/recipes'),
        element: <Home></Home>,
      },
      {
        path: "/about",
        element: <About></About>,
      },
      {
        path: "/contact",
        element: <h1>Contact</h1>,
      },
      {
        path: "/all-recipes",
        
        element:<AllRecipe></AllRecipe>
      },
      {
        path: "/my-recipes",
        element:<MyRecipe></MyRecipe>
      },
      {
        path: "/add-recipe",
        element:<AddRecipe></AddRecipe>
      },
      {
        path: "/login",
        element:<Login></Login>
      },
      {
        path: "/signup",
        element: <SignUp></SignUp>,
      },
      {
        path:"/profile",
        element:<ProfilePage></ProfilePage>
      },
      {
        path:"/update-profile",
        element:<UpdateProfile></UpdateProfile>
      }
    ],
  },
  
  
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
  </StrictMode>,
)
