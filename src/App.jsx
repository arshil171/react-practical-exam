import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import ProductList from "./component/ProductList";
import ProductForm from "./component/ProductForm";
import Login from "./pages/Login";
import PrivateRoute from "./component/PrivateRoute";

const App = () => {
  return (
    <div className="bg-gray-50 min-h-screen">
      <Navbar />
      <div className="max-w-6xl mx-auto px-4 py-24">
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route
            path="/add"
            element={
              <PrivateRoute>
                <ProductForm />
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<Login />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
