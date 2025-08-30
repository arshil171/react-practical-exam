import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ProductItem from "./ProductItem";
import ProductForm from "./ProductForm";
import { fetchProducts } from "../redux/fetures/slice";
import { IoSearch, IoSearchOutline } from "react-icons/io5";

const ProductList = () => {
  const [productData, setProductData] = useState([]);
  const [editData, setEditData] = useState(null);

  const dispatch = useDispatch();
  const fetchData = useSelector((state) => state.slice.todo);
  const { user } = useSelector((s) => s.auth);

  // fetch all products
  function fetchProduct() {
    dispatch(fetchProducts());
    setProductData(fetchData);
  }

  useEffect(() => {
    if (fetchData) {
      setProductData(fetchData);
    }
  }, [fetchData]);

  useEffect(() => {
    fetchProduct();
  }, [dispatch]);

  //  Searching
  function handleSearch(e) {
    let search = fetchData.filter((item) =>
      item.title.toLowerCase().includes(e.target.value.toLowerCase())
    );
    setProductData(search);
  }

  // Sort
  function handleSort(e) {
    let value = e.target.value;
    let sorted = [...productData];
    if (value === "asc") {
      sorted.sort((a, b) => a.price - b.price);
    } else if (value === "des") {
      sorted.sort((a, b) => b.price - a.price);
    }
    setProductData(sorted);
  }

  // Category
  function handleCategory(e) {
    if (e.target.value === "all") {
      setProductData(fetchData);
      return;
    }
    let filtered = fetchData.filter(
      (item) => item.category.toLowerCase() === e.target.value.toLowerCase()
    );
    setProductData(filtered);
  }

  return (
    <div className="mt max-w-7xl mx-auto px-4 space-y-6">

      <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-white shadow-md p-4 rounded-lg">
        <div className="flex gap-10 w-[350px]  ">
          <select
            onChange={handleSort}
            className="border px-3 py-2 w-[50%] rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Sort by Price</option>
            <option value="asc">Low → High</option>
            <option value="des">High → Low</option>
          </select>

          <select
            onChange={handleCategory}
            className="border px-3 py-2 w-[50%] rounded-lg bg-gray-50 focus:ring-2 focus:ring-blue-500"
          >
            <option value="all">All</option>
            <option value="fashion">Fashion</option>
            <option value="electronics">Electronics</option>
            <option value="sports">Sports</option>
            <option value="mobile">Mobile</option>
            <option value="beauty">Beauty</option>
          </select>
        </div>

        <div className="relative  w-[400px]">
          <IoSearchOutline className="w-[30px] h-[20px] absolute top-[10px] left-[5px]" />
          <input
            type="text"
            onChange={handleSearch}
            placeholder="Search by title..."
            className="border px-10 py-2 rounded-lg flex-1 sm:flex-none w-[100%]  bg-gray-50  "
          />
        </div>
      </div>

      {user && editData && (
        <div className="bg-white shadow-md rounded-lg p-6">
          <ProductForm
            updateData={editData}
            boolean={true}
            setBoolean={() => setEditData(null)}
            fetchProduct={fetchProduct}
            editId={editData.id}
          />
        </div>
      )}


      <ProductItem
        fetchData={productData}
        fetchProduct={fetchProduct}
        onEdit={(item) => setEditData(item)}
      />
    </div>
  );
};

export default ProductList;
