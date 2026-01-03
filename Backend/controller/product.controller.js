import Products from '../models/product.model.js'
import asyncHandle from '../middleware/asyncHandler.js'

export const getProducts = asyncHandle(async (req, res) => {
    const pageSize = 8;
    const page = Number(req.query.pageNumber) || 1;
    const keyword = req.query.keyword ? {
        name: {
            $regex: req.query.keyword,
            $options: 'i'
        }
    } : {}
    const count = await Products.countDocuments({...keyword})
    const products = await Products.find({...keyword}).limit(pageSize).skip(pageSize * (page - 1))
   
    res.json({products, page, pages: Math.ceil(count / pageSize)})
})

export const getProductById = asyncHandle(async (req, res) => {
    const products = await Products.findById(req.params.id)
    if (products) {
      return res.send(products)
    }else{
        res.status(404)
        throw new Error('Product not found')
    }
})

export const CreateProduct = asyncHandle(async (req, res) => {
    const product = new Products({
        name: 'Sample name',
        price: 0,
        user: req.user._id,
        image: '/images/sample.jpg',
        brand: 'Sample brand',
        category: 'Sample category',
        countInStock: 0,
        numreviews: 0,
        rating:3.5,
        description: 'Sample description',
    })
    const createdProduct = await product.save()
    res.status(201).json(createdProduct)
})

export const updateProduct = asyncHandle(async (req, res) => {
    const { name, price, description, image, brand, category, countInStock } = req.body
    const product = await Products.findById(req.params.id)
    if (product) {
        product.name = name
        product.price = price
        product.description = description
        product.image = image
        product.brand = brand
        product.category = category
        product.countInStock = countInStock
        const updatedProduct = await product.save() 
        res.json(updatedProduct)
    } else {
        res.status(404)
        throw new Error('Resource not found')
    }
})

export const DeleteProduct = asyncHandle(async (req, res) => {
    
    const product = await Products.findById(req.params.id)
    if (product) {
        await product.deleteOne({_id: product._id})
        res.json({message:'Product removed'})
    } else {
        res.status(404)
        throw new Error('Resource not found')
    }
})

export const createProductReview = asyncHandle(async (req, res) => {
    const {rating, comment} = req.body
    const product = await Products.findById(req.params.id)
    if (product) {
        const alreadyReviewed = product.review.find(r => r.user.toString() === req.user._id.toString())
        if (alreadyReviewed) {
            res.status(400)
            throw new Error('Product already reviewed')
        }
        const review = {
            name: req.user.name,
            rating: Number(rating),
            comment,
            user: req.user._id  
        }
        product.review.push(review)
        product.numreviews = product.review.length
        product.rating = product.review.reduce((acc, item) => item.rating + acc, 0) / product.review.length
        await product.save()
        res.status(201).json({message: 'Review added'})
    } else {
        res.status(404)
        throw new Error('Resource not found')
    }    
})  

export const getTopProducts = asyncHandle(async (req, res) => {
    const products = await Products.find({}).sort({rating: -1}).limit(3)
    res.status(201).json(products)
})                                      
