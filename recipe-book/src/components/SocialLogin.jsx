import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import React, { use } from 'react';
import { FcGoogle } from "react-icons/fc";
import { auth } from '../Firebase/firebase.config';
import { AuthContext } from '../context/AuthContext';
const SocialLogin = () => {
    const provider = new GoogleAuthProvider();
    const userInfo = use(AuthContext);
    const { setUser, user } = userInfo.userInfo;
    // console.log(user);
    const handleGoogleLogin = () => {
        signInWithPopup(auth, provider)
            .then(result => {
                const user = result.user;
                console.log(user);
                setUser(user);
            })
            .catch(error => {
                console.error(error);
            });
    }

    return (
        
        <div>
            <div onClick={handleGoogleLogin} className="flex justify-center items-center space-x-4">
                <FcGoogle size={30} />
            </div>
        </div>
    );
};

export default SocialLogin;