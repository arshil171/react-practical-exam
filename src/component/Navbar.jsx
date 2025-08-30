import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { clearUser } from "../redux/fetures/authSlice";
import { auth } from "../config/firebase";
import { signOut } from "firebase/auth";
import { HiMenu, HiX } from "react-icons/hi";

const Navbar = () => {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await signOut(auth);
    dispatch(clearUser());
    navigate("/login");
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-md z-50">
      <nav className="max-w-6xl mx-auto h-16 px-4 flex items-center justify-between">
     
        <Link to="/" className="font-bold text-xl text-blue-600">
          ProductApp
        </Link>

        
        <div className="hidden md:flex gap-6 items-center">
          <NavLink
            to="/"
            className={({ isActive }) =>
              `hover:text-blue-600 ${isActive ? "text-blue-600 font-semibold" : ""}`
            }
          >
            Home
          </NavLink>
          {user && (
            <NavLink
              to="/add"
              className={({ isActive }) =>
                `hover:text-blue-600 ${isActive ? "text-blue-600 font-semibold" : ""}`
              }
            >
              Add Product
            </NavLink>
          )}
        </div>

    
        <div className="hidden md:flex items-center gap-3">
          {user ? (
            <>
              {user.photo && (
                <img
                  src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSIFYgpCPMtvHYo7rQ8fFSEgLa1BO78b_9hHA&s"
                  alt="user"
                  className="w-[50px]"
                />
              )}
              <button
                onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-1.5 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700 transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl text-gray-700"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="md:hidden bg-white shadow-md border-t px-4 py-3 space-y-3">
          <NavLink
            to="/"
            onClick={() => setMenuOpen(false)}
            className="block hover:text-blue-600"
          >
            Home
          </NavLink>
          {user && (
            <NavLink
              to="/add"
              onClick={() => setMenuOpen(false)}
              className="block hover:text-blue-600"
            >
              Add Product
            </NavLink>
          )}
          {user ? (
            <div className="flex items-center justify-between">
              {user.photo && (
                <img
                  src={user.photo}
                  alt="user"
                  className="w-9 h-9 rounded-full border"
                />
              )}
              <button
                onClick={() => {
                  handleLogout();
                  setMenuOpen(false);
                }}
                className="bg-red-500 text-white px-4 py-1.5 rounded hover:bg-red-600 transition"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="block bg-blue-600 text-white px-4 py-1.5 rounded hover:bg-blue-700 transition text-center"
            >
              Login
            </Link>
          )}
        </div>
      )}
    </header>
  );
};

export default Navbar;
