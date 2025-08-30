import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import {
    addProducts,
    fetchProducts,
    updateProduct as updateProductThunk,
} from "../redux/fetures/slice";

const ProductForm = ({ updateData, boolean, setBoolean, fetchProduct, editId }) => {
    const [data, setData] = useState({
        title: "",
        price: "",
        image: "",
        category: "",
    });
    const [submit, setSubmitData] = useState(null);
    const [error, setError] = useState({});
    const dispatch = useDispatch();

    function getUpdateData() {
        setData(updateData || { title: "", price: "", category: "", image: "" });
    }

    function updateProduct() {
        if (
            !data.title.trim() ||
            !data.price.trim() ||
            !data.image.trim() ||
            !data.category.trim()
        ) {
            alert("Please fill all fields before updating");
            return;
        }
        dispatch(updateProductThunk({ id: editId, updateData: data }));
        alert("Your Data is updated");
        fetchProduct();
        setBoolean(false);
        setData({ title: "", price: "", image: "", category: "" });
        setError({});
    }

    function addProduct() {
        if (handleError()) {
            setSubmitData(data);
            dispatch(addProducts(data));
            alert("Your data successfully added in product item page");
        
            setData({ title: "", price: "", image: "", category: "" });
            setError({});
        }

        function handleError() {
            let obj = {};
            let val = true;

            if (!data.title.trim()) {
                val = false;
                obj.title = "Please Enter a valid Title to your product";
            }
            if (!data.price.trim()) {
                val = false;
                obj.price = "Please Enter a valid Price";
            }
            if (!data.image.trim()) {
                val = false;
                obj.image = "Please Enter a valid image url";
            }
            if (!data.category.trim()) {
                val = false;
                obj.category = "Please select Category";
            }
            setError(obj);
            return val;
        }
    }

    useEffect(() => {
        if (typeof fetchProduct === "function") {
            fetchProduct();
        }
    }, [dispatch]);
    useEffect(() => {
        if (boolean) {
            getUpdateData();
        } else {

            setData({ title: "", price: "", image: "", category: "" });
            setError({});
        }
    }, [boolean, updateData]);

    return (
        <div className="bg-white shadow-md rounded-lg p-6 max-w-xl mx-auto mt-6">
            <h2 className="text-lg font-semibold mb-4">
                {boolean ? "Update Product" : "Add Product"}
            </h2>

            {/* Title */}
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Enter Product Title"
                    value={data.title}
                    onChange={(e) => setData({ ...data, title: e.target.value })}
                    className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                {error.title && <p className="text-red-500 text-sm mt-1">{error.title}</p>}
            </div>

            {/* Price */}
            <div className="mb-4">
                <input
                    type="number"
                    placeholder="Enter Product Price"
                    value={data.price}
                    onChange={(e) => setData({ ...data, price: e.target.value })}
                    className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                {error.price && <p className="text-red-500 text-sm mt-1">{error.price}</p>}
            </div>

            {/* Image */}
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Enter Product Image URL"
                    value={data.image}
                    onChange={(e) => setData({ ...data, image: e.target.value })}
                    className="w-full border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
                {error.image && <p className="text-red-500 text-sm mt-1">{error.image}</p>}
            </div>

            <div className="mb-4">
                <select
                    value={data.category}
                    onChange={(e) => setData({ ...data, category: e.target.value })}
                    className="w-full border rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                    <option value="">Select Category</option>
                    <option value="fashion">Fashion</option>
                    <option value="electronics">Electronics</option>
                    <option value="sports">Sports</option>
                    <option value="mobile">Mobile</option>
                    <option value="beauty">Beauty</option>
                </select>
                {error.category && (
                    <p className="text-red-500 text-sm mt-1">{error.category}</p>
                )}
            </div>

            {/* Buttons */}
            <div className="flex gap-3">
                {boolean ? (
                    <button
                        onClick={updateProduct}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
                    >
                        Update
                    </button>
                ) : (
                    <button
                        onClick={addProduct}
                        className="bg-black text-white px-4 py-2 rounded hover:bg-white hover:text-black hover:border  transition"
                    >
                        Submit
                    </button>
                )}
                {boolean && (
                    <button
                        onClick={() => setBoolean(false)}
                        className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500 transition"
                    >
                        Cancel
                    </button>
                )}
            </div>
        </div>
    );
};

export default ProductForm;
