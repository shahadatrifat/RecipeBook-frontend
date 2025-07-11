import React, { useEffect, useState } from 'react';
import { AuthContext } from './AuthContext';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword,  } from 'firebase/auth';
import { auth } from '../Firebase/firebase.config';
import toast from 'react-hot-toast';
import Loading from '../components/Loading';


const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(false);
    if(loading){
        return <Loading></Loading>
    }
  
    // const location = useLocation();
    // create user function
    const createUser = async(email, password)=>{
        setLoading(true);
        console.log("Creating user with email:", email, " and password:", password);
        try {
            const userCredential = await createUserWithEmailAndPassword(auth, email, password);
            const user = userCredential.user;
            console.log("User created:", user);
            setUser(user);
            setLoading(false);
            toast.success("User created:", user);
            setTimeout(() => {
            window.location.href = '/';
             }, 3000);
        } catch (error) {
            toast.error("Error creating user:", error);
        }
        

    }
    // login function
    const loginUser = (email, password) =>{
        setLoading(true);
        return signInWithEmailAndPassword(auth, email, password)

        .then((userCredential) => {
            const user = userCredential.user;
            console.log("User logged in:", user);
            setUser(user);
            setLoading(false);
            toast.success("Login successful");
            // You can also redirect the user or perform other actions here
            setTimeout(() => {
                window.location.href = '/';
            }, 2000);
        })
        .catch((error) => {
            toast.error("Error logging in:", error);
        });
    }
    // onAuthStateChanged
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            if (user) {
                setUser(user);
                setLoading(false);
            } else {
                setUser(null);
            }
        });
        return () => unsubscribe();
    }, []);

    const handleLogout = () => {
        auth.signOut()
            .then(() => {
                toast.success("User logged out");
                setUser(null);
                // You can also redirect the user or perform other actions here
                setTimeout(() => {
                    window.location.href = '/login';
                }, 1000);
            })
            .catch((error) => {
                console.error("Error logging out:", error);
            });
    };
    

    const userInfo = {
        createUser,
        loginUser,
        user,
        setUser,
        handleLogout,
        loading,
        setLoading,
        isAuthenticated: !!user,
        userEmail: user ? user.email : null,
        
    };
    return (
        <AuthContext.Provider value={{ userInfo }}>
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;