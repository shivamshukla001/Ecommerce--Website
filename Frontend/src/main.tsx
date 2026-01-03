
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import { PayPalScriptProvider } from '@paypal/react-paypal-js'
import { Provider } from 'react-redux'
import {HelmetProvider} from 'react-helmet-async'
import store from './store.ts'
import './assets/styles/bootstrap.custom.css'
import './assets/styles/index.css'
import App from './App.tsx'
import Homescreen from './screens/Homescreen.tsx'
import PrivateRoute from './component/PrivateRoute.tsx'
import Productscreen from './screens/Productscreen.tsx'
import CartScreen from './screens/CartScreen.tsx'
import LoginScreen from './screens/LoginScreen.tsx'
import RegisterScreen from './screens/RegisterScreen.tsx'
import ShipingScren from './screens/ShipingScreen.tsx'
import PaymentScreen from './screens/PaymentScreen.tsx'
import PlaceOrder from './screens/PlaceOrder.tsx'
import OrderScreen from './screens/OrderScreen.tsx'
import ProfileScreen from './screens/ProfileScreen.tsx'
import AdminRoute from './component/AdminRoute.tsx'
import OrderListScreen from './screens/OrderListScreen.tsx'
import ProductListScreen from './screens/ProductListScreen.tsx'
import ProductEditScreen from './screens/ProductEditScreen.tsx'
import UserListScreen from './screens/UserListScreen.tsx'
import UserEditScreen from './screens/UserEditScreen.tsx'


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path="/" element={<App />} >
      <Route index={true} path="/" element={<Homescreen />} />
      <Route  path="/search/:keyword" element={<Homescreen />} />
      <Route  path="/page/:pageNumber" element={<Homescreen />} />
      <Route  path="/search/:keyword/page/:pageNumber" element={<Homescreen />} />
      <Route path="/product/:id" element={<Productscreen />} />
      <Route path="/cart" element={<CartScreen />} />
      <Route path="/login" element={<LoginScreen />} />
      <Route path="/register" element={<RegisterScreen />} />




      <Route path='' element={<PrivateRoute />}>
        <Route path="/shipping" element={<ShipingScren />} />
        <Route path="/payment" element={<PaymentScreen />} />
        <Route path="/placeorder" element={<PlaceOrder />} />
        <Route path="/order/:id" element={<OrderScreen />} />
        <Route path="/profile" element={<ProfileScreen />} />
      </Route>

      <Route path="/admin" element={<AdminRoute />}>
        <Route path="orderlist" element={<OrderListScreen />} />
        <Route path="productlist" element={<ProductListScreen />} />
        <Route path="productlist/:pageNumber" element={<ProductListScreen />} />
        <Route path="userlist" element={<UserListScreen />} />
        <Route path="user/:id/edit" element={<UserEditScreen />} />
        <Route path="product/:id/edit" element={<ProductEditScreen/>} />
      </Route>



    </Route>
  )
)

createRoot(document.getElementById('root')!).render(
<HelmetProvider>
  <Provider store={store}>
    <PayPalScriptProvider deferLoading={true}>
      <RouterProvider router={router} />
    </PayPalScriptProvider>
  </Provider>
</HelmetProvider>

)
