import React, { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
} from "firebase/auth";
import { auth } from "../../firebase/firebase_init";

const AuthProvider = ({ children }) => {
  const [user, setuser] = useState(null);
  const [loading, setloading] = useState(true);
  const signup = (email, password) => {
    setloading(true);
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const signin = (email, password) => {
    setloading(true);
    return signInWithEmailAndPassword(auth, email, password);
  };

  // Sign With Google
  const provider = new GoogleAuthProvider();
  const SignWithGoogle = () => {
    return signInWithPopup(auth, provider);
  };

  const logout = () => {
    setloading(true);
    signOut(auth);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      // console.log(currentUser);
      setuser(currentUser);
      setloading(false);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  const [Userdata, setUserdata] = useState([]);

  // console.log(Userdata);
  useEffect(() => {
    if (!user?.email || Userdata.length > 0) return;
    const encodedEmail = encodeURIComponent(user.email);
    fetch(`https://plant-tracker-server-five.vercel.app/plants/${encodedEmail}`)
      .then((res) => res.json())
      .then((data) => setUserdata(data));
  }, [user?.email, Userdata.length]);

  const userInfo = {
    signup,
    signin,
    SignWithGoogle,
    user,
    loading,
    setloading,
    Userdata,
    setUserdata,
    logout,
  };

  return <AuthContext value={userInfo}>{children}</AuthContext>;
};

export default AuthProvider;
