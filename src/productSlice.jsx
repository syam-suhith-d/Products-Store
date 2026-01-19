import { createAsyncThunk, createSlice } from "@reduxjs/toolkit"
// createAsyncThunk is used to perfom the
// asynchronous operations like api calls 
// The entire function returns the api data 
export var fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async()=>{
        var response = await fetch("https://fakestoreapi.com/products")
        var data = await response.json()
        return data 
    }
) 

// stores the initail value 
var initialState = {
    products : [],
    loading : false,
    error : null 
}

var productSlice = createSlice({
    name : "products", 
    initialState,
    reducers : {},
    extraReducers : (builder)=>{
        builder
        .addCase(fetchProducts.pending,(state)=>{
            state.loading = true
        })
        .addCase(fetchProducts.fulfilled,(state,action)=>{
            state.loading = false
            state.products = action.payload
        })
        .addCase(fetchProducts.rejected,(state,action)=>{
            state.loading = false
            state.error = action.error.message 
        })
    }
})
export default productSlice.reducer