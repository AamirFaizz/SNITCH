
import { createProduct, getSellerProduct, getAllProducts } from '../services/product.api.js'
import { setSellerProduct } from '../state/product.slice.js'
import { useDispatch } from 'react-redux'

export const useProduct = () => {
    const dispatch = useDispatch()

    async function handleCreateProduct(formData) {
        const data = await createProduct(formData)
        return data.product
    }

    async function handleGetSellerProduct() {
        const data = await getSellerProduct()
        dispatch(setSellerProduct(data.products))
        return data.products
    }

    async function handleGetAllProducts() {

        const data = await getAllProducts()
        dispatch(setSellerProduct(data.products))
    }

    return { handleCreateProduct, handleGetSellerProduct, handleGetAllProducts }
}