import express from 'express'
// import products from '../data/product.js'
import {ProtectedRoute,Admin} from '../middleware/authMiddleware.js'
import { getProducts,getProductById,CreateProduct, updateProduct, DeleteProduct, createProductReview, getTopProducts } from '../controller/product.controller.js'

const router = express.Router()

router.route('/').get(getProducts).post(ProtectedRoute,Admin,CreateProduct)

router.get('/top', getTopProducts)

router.route('/:id').get(getProductById).put(ProtectedRoute,Admin,updateProduct).delete(ProtectedRoute,Admin,DeleteProduct)

router.route('/:id/reviews').post(ProtectedRoute, createProductReview)

export default router;