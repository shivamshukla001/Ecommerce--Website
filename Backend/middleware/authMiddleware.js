import jwt from 'jsonwebtoken'
import User from '../models/user.model.js'
import asyncHandle from './asyncHandler.js'

// Protected Route
export const ProtectedRoute = asyncHandle(async(req, res, next) => {
let token;
token = req.cookies.jwt
if(token){
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = await User.findById(decoded.userId).select('-password')
        next()
    } catch (error) {
        console.log(error)
        res.status(401)
        throw new Error('Not authorized, token failed')
    }
}else{
    res.status(401)
    throw new Error('Not authorized, no token')
}
})

// Admin middleware
export const Admin = (req, res, next) => {
    if(req.user && req.user.isAdmin){
        next()
    }else{
        res.status(401)
        throw new Error('Not authorized as an admin')
    }
}