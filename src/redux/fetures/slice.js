import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import axios from 'axios';


// Fetch products
export const fetchProducts = createAsyncThunk(
    "fetchProductData",
    async () => {
        const response = await axios.get("http://localhost:3000/Products");

        // console.log(response.data, "data");
        return response.data;
    }
);

// Add product 
export const addProducts = createAsyncThunk(
    "addProduct",
    async (todo) => {
        const response = await axios.post("http://localhost:3000/Products", todo)
        return response.data
    }
)

// //delete Pproduct

export const deleteProduct = createAsyncThunk(
    "deleteProduct",
    async (deleteid) =>{
        const response = await axios.delete(`http://localhost:3000/Products/${deleteid}` )
        console.log(response.data)
        return deleteid
    }
)

//  update product

export const updateProduct = createAsyncThunk(
    "updateProduct",
    async ({ id, updateData }) => {
        const response = await axios.patch(`http://localhost:3000/Products/${id}`, updateData)
        return response.data
    }
)

const initialState = {
    todo: [],
    taskData: {},
    deleteid: "",
    editId: ""
}

export const slice = createSlice({
    name: 'sliceData',
    initialState,
    reducers: {



    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.todo = [...action.payload];
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                console.error("Fetch products error:", action.error);
            });
        builder
            .addCase(addProducts.fulfilled, (state, action) => {
                state.taskData = { ...action.payload }
            })
            .addCase(addProducts.rejected, (state, action) => {
                console.error("Add product error", action.error)
            })
        builder
            .addCase(deleteProduct.fulfilled , (state , action) =>{
               state.todo = state.todo.filter(item => item.id != action.payload)
               console.log(state.id)
            })
            .addCase(deleteProduct.rejected,(state , action) =>{
                console.log("delete product error" , action.error)
            })
        builder
            .addCase(updateProduct.fulfilled, (state, action) => {
                state.todo = state.todo.map((item) =>
                    item.id === action.payload.id ? action.payload : item
                );
            })
            .addCase(updateProduct.rejected, (state, action) => {
                console.log("update product error", action.error)
            })
    }



})


export const { } = slice.actions

export default slice.reducer