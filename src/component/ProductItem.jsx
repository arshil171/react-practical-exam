import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteProduct as deleteProductThunk } from "../redux/fetures/slice";

const ProductItem = ({ fetchData, fetchProduct, onEdit }) => {
  const dispatch = useDispatch();
  const { user } = useSelector((s) => s.auth);

  function handleDelete(id) {
    dispatch(deleteProductThunk(id));
    alert("Your product successfully deleted");
    fetchProduct();
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 px-4">
      {fetchData &&
        fetchData.map((item, i) => (
          <div
            key={i}
            className="bg-white border rounded-xl shadow-md p-5 flex flex-col items-center hover:shadow-xl transition duration-300"
          >
            {/* Product Image */}
            <div className="w-44 h-44 flex items-center justify-center bg-gray-50 rounded-lg overflow-hidden mb-4">
              <img
                className="object-contain w-full h-full"
                src={item.image || "https://via.placeholder.com/200"}
                alt={item.title || "no image"}
              />
            </div>

            {/* Product Info */}
            <div className="text-center space-y-1">
              <p className="font-semibold text-lg text-gray-800 line-clamp-1">
                {item.title}
              </p>
              <p className="text-xl font-bold text-green-600">₹{item.price}</p>
              <p className="text-sm text-gray-500 capitalize">
                {item.category}
              </p>
            </div>

            {/* Buttons (visible only if logged in) */}
            {user && (
              <div className="flex gap-4 mt-5">
                <button
                  onClick={() => onEdit(item)}
                  className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition font-medium shadow-sm"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-500 text-white px-5 py-2 rounded-lg hover:bg-red-600 transition font-medium shadow-sm"
                >
                  Delete
                </button>
              </div>
            )}
          </div>
        ))}
    </div>
  );
};

export default ProductItem;
