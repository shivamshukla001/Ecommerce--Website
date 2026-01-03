import express from 'express'
import { addOrderItems,
    getMyOrder,
    getOrderById,
    updateOrderToPaid,
    updateOrderToDelivered,
    getOrders } from '../controller/order.controller.js'
import { ProtectedRoute, Admin } from '../middleware/authMiddleware.js'
const router = express.Router()

router.route('/').post(ProtectedRoute, addOrderItems).get(ProtectedRoute, Admin, getOrders)
router.route('/mine').get(ProtectedRoute, getMyOrder)
router.route('/:id').get(ProtectedRoute, getOrderById)
router.route('/:id/pay').put(ProtectedRoute, updateOrderToPaid)
router.route('/:id/deliver').put(ProtectedRoute, Admin, updateOrderToDelivered)

export default router;