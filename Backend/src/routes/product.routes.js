
import express from 'express'
import { authenticateSeller } from '../middlewares/auth.middleware.js'
import { createProduct, getAllProducts, getProductDetails, getSellerProduct } from '../controllers/product.controller.js'
import multer from 'multer'
import { ProductValidator } from '../validator/product.validator.js'

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    }
})

const router = express.Router()

router.post('/', authenticateSeller, upload.array('images', 7), ProductValidator, createProduct)

router.get('/seller', authenticateSeller, getSellerProduct)

router.get('/', getAllProducts)

router.get('/detail/:id', getProductDetails)

export default router