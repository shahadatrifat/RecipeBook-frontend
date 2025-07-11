import React from 'react';
import { LuLoader } from "react-icons/lu";
const Loading = () => {
    return (
         <div className="flex justify-center items-center min-h-screen">
      <LuLoader
        className="text-5xl text-orange-500 animate-spin drop-shadow-[0_0_6px_rgba(255,115,0,0.7)]"
        title="Loading..."
      />
    </div>
    );
};

export default Loading;