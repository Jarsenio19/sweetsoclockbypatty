
import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [],
  cartOpen: false,
};

const CartSlice = createSlice({
  name: "cart",
  initialState,

  reducers: {

    // ADD PRODUCT TO CART
    addToCart: (state, action) => {
      const product = action.payload;

      if (!product || !product.name) return;

      const quantityToAdd = Math.max(
        1,
        Number(product.quantity) || 1
      );

      const existingProduct = state.items.find(
        (item) => item.name === product.name
      );

      if (existingProduct) {
        existingProduct.quantity += quantityToAdd;
      } else {
        state.items.push({
          ...product,
          quantity: quantityToAdd,
        });
      }
    },

    // INCREASE QUANTITY
    increaseQuantity: (state, action) => {
      const product = state.items.find(
        (item) => item.name === action.payload
      );

      if (product) {
        product.quantity += 1;
      }
    },

    // DECREASE QUANTITY
    decreaseQuantity: (state, action) => {
      const product = state.items.find(
        (item) => item.name === action.payload
      );

      if (product && product.quantity > 1) {
        product.quantity -= 1;
      }
    },

    // REMOVE PRODUCT
    removeItem: (state, action) => {
      state.items = state.items.filter(
        (item) => item.name !== action.payload
      );
    },

    // CLEAR CART
    clearCart: (state) => {
      state.items = [];
    },

    // OPEN CART
    openCart: (state) => {
      state.cartOpen = true;
    },

    // CLOSE CART
    closeCart: (state) => {
      state.cartOpen = false;
    },

  },
});

// EXPORT ACTIONS
export const {
  addToCart,
  increaseQuantity,
  decreaseQuantity,
  removeItem,
  clearCart,
  openCart,
  closeCart,
} = CartSlice.actions;

// EXPORT REDUCER
export default CartSlice.reducer;
