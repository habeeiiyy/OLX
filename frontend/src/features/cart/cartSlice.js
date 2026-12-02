import { createSlice } from "@reduxjs/toolkit";


const cartSlice = createSlice({

    name: "cart",

    initialState: {
        items: []
    },

    reducers: {

        addToCart: (state, action) => {

            const product = action.payload;

            const existing = state.items.find(
                (item) => item.product.id === product.id
            );
         if (existing) {

                existing.quantity += 1;

         } else {

             state.items.push({
                    product,
                    quantity: 1
                });

            }

        },


        updateQuantity: (state, action) => {

            const { id, quantity } = action.payload;

           const item = state.items.find(
             (item) => item.product.id === id
            );

           if (item && quantity > 0) {

                item.quantity = quantity;

            }

        },


        removeFromCart: (state, action) => {

    state.items = state.items.filter(
                (item) => item.product.id !== action.payload
            );

        },


      clearCart: (state) => {
            state.items = [];

        }

    }

});

export const {
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart
} = cartSlice.actions;


export default cartSlice.reducer;