
import { createSlice } from '@reduxjs/toolkit'

const productSlice = createSlice({
    name: 'product',
    initialState: {
        sellerProducrts: []
    },
    reducers: {
        setSellerProduct: (state, action) => {
            state.sellerProducrts = action.payload
        }
    }
})


export const { setSellerProduct } = productSlice.actions

export default productSlice.reducer