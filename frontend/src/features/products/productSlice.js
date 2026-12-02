import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import api from "../../api/axios";


export const fetchProducts = createAsyncThunk(
    "products/fetchAll",

    async (filters = {}, { rejectWithValue }) => {

        try {
       const response = await api.get("products/", {
                params: filters
            });
           return response.data;
        } catch (error) {
        return rejectWithValue(
              error.response?.data || "Network error"
            );
        }

    }
);


export const fetchProductDetails = createAsyncThunk(
    "products/fetchDetails",

    async (id, { rejectWithValue }) => {

        try {

          const response = await api.get(`products/${id}/`);
            return response.data;
        } catch (error) {
            return rejectWithValue(
            error.response?.data || "Product not found"
            );

        }

    }
);


export const createProduct = createAsyncThunk(
    "products/create",

    async (productData, { getState, rejectWithValue }) => {

        try {

            const token = getState().auth.access;

         const response = await api.post(
            "products/",
                productData,
                {
               headers: {
                     Authorization: `Bearer ${token}`
                    }
                }
            );
      return response.data;

        } catch (error) {
            return rejectWithValue(
                error.response?.data || "Network error"
            );

        }

    }
);


export const updateProduct = createAsyncThunk(
    "products/update",

    async ({ id, data }, { getState, rejectWithValue }) => {

        try {

            const token = getState().auth.access;
       const response = await api.patch(
                `products/${id}/`,
                data,
             {
                    headers: {
                    Authorization: `Bearer ${token}`
           }
                }
            );

        return response.data;
        } catch (error) {

            return rejectWithValue(
             error.response?.data || "Network error"
            );
        }

    }
);


const productSlice = createSlice({

    name: "products",

    initialState: {
        items: [],
        selectedProduct: null,        
        
    loading: false,
        error: null
    },

    reducers: {},

    extraReducers: (builder) => {

        builder

            .addCase(fetchProducts.pending, (state) => {

             state.loading = true;
                state.error = null;

            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
              state.loading = false;
              state.items = action.payload;

            })

        .addCase(fetchProducts.rejected, (state, action) => {

                state.loading = false;
                state.error = action.payload;
            })
            .addCase(fetchProductDetails.pending, (state) => {

                state.loading = true;
                state.error = null;

            })
            .addCase(fetchProductDetails.fulfilled, (state, action) => {

                state.loading = false;
                state.selectedProduct = action.payload;

            })

            .addCase(fetchProductDetails.rejected, (state, action) => {

                state.loading = false;
                state.error = action.payload;

            })

    .addCase(createProduct.fulfilled, (state, action) => {

                state.items.push(action.payload);

            })

            .addCase(updateProduct.fulfilled, (state, action) => {

                state.selectedProduct = action.payload;

            });

        }
});
export default productSlice.reducer;