import { Outlet, Navigate } from "react-router-dom"
import { useSelector } from "react-redux"
import Loader from "./Loader"

const AdminRoute = () => {
    const userInfo = useSelector((state: any) => state.auth?.userInfo) // More specific path
    
    // DEBUG: Check console for auth state
    console.log('AdminRoute userInfo:', userInfo)

    // Show loader while auth state loads
    if (userInfo === undefined || userInfo === null) {
        return <Loader />
    }

    // Admin check
    return userInfo?.isAdmin 
        ? <Outlet /> 
        : <Navigate to="/login" replace />
}

export default AdminRoute
