
import express from 'express'
import { authenticateSeller } from '../middlewares/auth.middleware.js'
import { createProduct } from '../controllers/product.controller.js'
import multer from 'multer'
import { ProductValidator } from '../validator/product.validator.js'

const upload = multer({
    storage: multer.memoryStorage(),
    limits: {
        fileSize: 5 * 1024 * 1024
    }
})

const routre = express.Router()

routre.post('/', ProductValidator, authenticateSeller, upload.array('images', 7), createProduct)

export default routre