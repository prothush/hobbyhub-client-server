import React, { createContext, useEffect, useState } from 'react';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, signOut, updateProfile } from "firebase/auth";
import { auth } from '../firebase/firebase';
import { toast } from 'react-toastify';


export const AuthContext = createContext()



const AuthProvider = ({ children }) => {

    const provider = new GoogleAuthProvider();


    const [user, setUser] = useState("")
    const [loading, setLoading] = useState(true)
    const successMsg = (msg) => toast.success(msg)
    const errorMsg = (msg) => toast.error(msg)

    

    // Dark Theme Controller
    const [theme, setTheme]= useState(localStorage.getItem("theme") ? localStorage.getItem("theme") : "light")

    useEffect(()=>{
        localStorage.setItem("theme", theme)
      
    },[theme])

    

    // 


    const userLogin = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)

    }

    const googleLogin = () => {
        return signInWithPopup(auth, provider)
    }

    const logOut = () => {
        return signOut(auth)
    }


    const createUser = (email, password) => {
        return createUserWithEmailAndPassword(auth, email, password)



    }

    const updateUser = (updatedData) => {
        return updateProfile(auth.currentUser, updatedData)
    }

    useEffect(() => {
        const unSubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser)
            setLoading(false)
        })
        return () => {
            unSubscribe()
        }
    }, [])


    const authData = {
        userLogin,
        googleLogin,
        createUser,
        successMsg,
        errorMsg,
        user,
        setUser,
        updateUser,
        loading,
        setLoading,
        logOut,
        setTheme,
        theme


    }
    return (
        <AuthContext value={authData}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;