import React, { createContext, useEffect, useState} from 'react';
import { createUserWithEmailAndPassword, onAuthStateChanged, signInWithEmailAndPassword, signOut, updateProfile} from "firebase/auth";
import { auth } from '../firebase/firebase';
import { toast } from 'react-toastify';

export const AuthContext= createContext()


const AuthProvider = ({children}) => {
    
    const [user, setUser]= useState("")
    const [loading, setLoading]= useState(true)
    const successMsg= (msg)=>toast.success(msg)
    const errorMsg= (msg)=>toast.error(msg)


    const userLogin= (email, password)=>{
        return signInWithEmailAndPassword(auth, email, password)

    }

    const logOut = ()=>{
        return signOut(auth)
    }


    const createUser= (email, password)=>{       
        return createUserWithEmailAndPassword(auth, email, password)
        
        
        
    }

    const updateUser= (updatedData)=>{
        return updateProfile(auth.currentUser, updatedData)
    }

    useEffect(()=>{
        const unSubscribe= onAuthStateChanged(auth, (currentUser)=>{
            setUser(currentUser)
            setLoading(false)
        })
        return ()=>{
            unSubscribe()
        }
    },[])


    const authData= {
        userLogin,
        createUser,
        successMsg,
        errorMsg,
        user,
        setUser,
        updateUser,
        loading,
        setLoading,
        logOut


    }
    return (
        <AuthContext value={authData}>
            {children}
        </AuthContext>
    );
};

export default AuthProvider;