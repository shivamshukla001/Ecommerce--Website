import {configureStore} from '@reduxjs/toolkit'
import { apiSclice } from './slices/apiSlice'
import cartSliceReducer from './slices/CartSlice'
import authSliceReducer from './slices/authSlice'
 const store = configureStore({
    reducer:{
        [apiSclice.reducerPath]:apiSclice.reducer,
        cart:cartSliceReducer,
        auth:authSliceReducer
        
    },
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware().concat(apiSclice.middleware),
    devTools:true
})

export default store