import React from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../config/firebase";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/fetures/authSlice";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleGoogleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = {
        name: result.user.displayName,
        email: result.user.email,
        photo: result.user.photoURL,
        uid: result.user.uid,
      };
      dispatch(setUser(user));
      navigate("/");
    } catch (error) {
      console.error("Google login error:", error);
      alert("Login failed");
    }
  };

  return (
    <div className="pt-24 max-w-md mx-auto">
      <div className="border rounded p-6 bg-white shadow text-center">
        <h2 className="text-xl font-bold mb-4">Login</h2>
        <button
          onClick={handleGoogleLogin}
          className="bg-red-500 text-white px-4 py-2 rounded w-full"
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
