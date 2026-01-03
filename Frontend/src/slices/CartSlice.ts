import { createSlice } from "@reduxjs/toolkit";
import { UpdateCart } from "../utils/CartUtils";
const initialState = localStorage.getItem("cart")
  ? JSON.parse(localStorage.getItem("cart"))
  : { cartItems: [],shippindAddress:{}, paymentMethod:'PayPal' };


const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addTocart: (state, action) => {
            const item = action.payload
            const existItem = state.cartItems.find((x: any) => x._id === item._id)
            if (existItem) {
                state.cartItems = state.cartItems.map((x: any) =>
                    x._id === existItem._id ? item : x
                );
            } else {
                state.cartItems = [...state.cartItems, item];
            }

            return UpdateCart(state)
        },
        removeFromCart: (state, action) => {
            state.cartItems = state.cartItems.filter((x: any) => x._id !== action.payload)
            return UpdateCart(state)
        },
        saveShippingAddress:(state,action)=>{
            state.shippingAddress = action.payload
            return UpdateCart(state)
        },
        savePaymentMethod:(state,action)=>{
            state.paymentMethod = action.payload
            return UpdateCart(state)
        },
        clearCartItems:(state)=>{
            state.cartItems = []
            return UpdateCart(state)
        }
    }
})

export const { addTocart,removeFromCart,saveShippingAddress, savePaymentMethod, clearCartItems } = cartSlice.actions

export default cartSlice.reducer