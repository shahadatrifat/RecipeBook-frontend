import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link } from 'react-router';

const Profile = () => {
  const { userInfo } = useContext(AuthContext);
  const user = userInfo.user;

  if (!user) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <p className="text-xl font-semibold">You are not logged in.</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-12 bg-transparent backdrop:blur-lg p-8 shadow-md rounded-lg">
      <h1 className="text-3xl font-bold text-center text-orange-500 mb-6">My Profile</h1>

      <div className="flex flex-col items-center gap-4">
        <img
          src={user.photoURL || 'https://i.ibb.co/2kR7cY9/default-avatar.png'}
          alt="Profile"
          className="w-28 h-28 rounded-full object-cover border-2 border-orange-500"
        />
        <h2 className="text-2xl font-semibold">{user.displayName || "Unnamed User"}</h2>
        <p className="text-gray-500">{user.email}</p>
      </div>

      <div className="mt-8 text-center">
        {/* back button */}
        <Link to="/" className=" btn btn-outline border-orange-500 hover:bg-orange-500">
           Back to Home
        </Link>
      </div>
    </div>
  );
};

export default Profile;
