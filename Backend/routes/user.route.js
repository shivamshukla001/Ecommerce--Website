import express from 'express'
import { registerUser, authUser, deleteUser, updateUser, getUserProfile, logoutUser, getUserById, updateUserProfile, getUser } from '../controller/user.controller.js'
import { ProtectedRoute, Admin } from '../middleware/authMiddleware.js'
const router = express.Router()

router.route('/').post(registerUser).get(ProtectedRoute, Admin, getUser)
router.post('/auth', authUser)
router.post('/logout', logoutUser)
router.route('/profile').get(ProtectedRoute, getUserProfile).put(ProtectedRoute, updateUserProfile)
router.route('/:id').delete(ProtectedRoute, Admin, deleteUser).get(ProtectedRoute, Admin, getUserById).put(ProtectedRoute, Admin, updateUser)

export default router;