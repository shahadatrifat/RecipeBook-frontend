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
import RecipeDetails from './pages/RecipeDetails.jsx';
import PrivateRoute from './context/PrivateRoute.jsx';
import ErrorPage from './pages/ErrorPage.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        loader:()=>fetch('https://recipe-book-backend-ten.vercel.app/recipes'),
        element: <Home></Home>,
      },
      {
        path: "/about",
        element: <About></About>,
      },
      {
        path: "/all-recipes",
        
        element:<AllRecipe></AllRecipe>
      },
      {
        path:"/recipes/:id",
        
        loader:({params})=>fetch(`https://recipe-book-backend-ten.vercel.app/recipes/${params.id}`),
        element:<PrivateRoute>
          <RecipeDetails></RecipeDetails>
        </PrivateRoute>
      },
      {
        path: "/my-recipes",
        element:<PrivateRoute>
          <MyRecipe></MyRecipe>
        </PrivateRoute>
      },
      {
        path: "/add-recipe",
        element:<PrivateRoute>
          <AddRecipe></AddRecipe>
        </PrivateRoute>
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
        element:<PrivateRoute>
          <ProfilePage></ProfilePage>
        </PrivateRoute>
      },
      {
        path:"/update-profile",
        element:<PrivateRoute>
          <UpdateProfile></UpdateProfile>
        </PrivateRoute>
      },
      {
        path:"/*",
        element:<ErrorPage></ErrorPage>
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
