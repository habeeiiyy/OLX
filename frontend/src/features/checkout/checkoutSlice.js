import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

import api from "../../api/axios";


export const checkoutProducts = createAsyncThunk(

    "checkout/submit",

    async (productIds, { getState, rejectWithValue }) => {

    try {

            const token = getState().auth.access;

            const response = await api.post(
                "checkout/",
           { product_ids: productIds },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
              }
                }
            );

            return response.data;

        } catch (error) {

         return rejectWithValue(
                error.response?.data || "Checkout failed"
            );

        }

    }

);


const checkoutSlice = createSlice({

    name: "checkout",

    initialState: {
        loading: false,
        success: false,
        error: null
    },

    reducers: {},

    extraReducers: (builder) => {

        builder

            .addCase(checkoutProducts.pending, (state) => {

              state.loading = true;
                state.success = false;
                state.error = null;

            })

        .addCase(checkoutProducts.fulfilled, (state) => {

            state.loading = false;
                state.success = true;

          })

            .addCase(checkoutProducts.rejected, (state, action) => {

            state.loading = false;
                state.error = action.payload;

            });

    }

});


export default checkoutSlice.reducer;