
import { createBrowserRouter } from 'react-router'
import Register from '../features/auth/pages/Register.jsx'
import Login from '../features/auth/pages/Login.jsx'
import CreateProduct from '../features/product/pages/CreateProduct.jsx'
import Dashboard from '../features/product/pages/Dashboard.jsx'
import Home from '../features/product/pages/Home.jsx'
import ProductDetail from '../features/product/pages/ProductDetail.jsx'
import SellerProductDetails from '../features/product/pages/SellerProductDetails.jsx'


export const routes = createBrowserRouter([
    {
        path: '/',
        element: <Home />
    },
    {
        path: '/register',
        element: <Register />
    },
    {
        path: '/login',
        element: <Login />
    },
    {
        path: '/product/:productId',
        element: <ProductDetail />
    },
    {
        path: 'seller',
        children: [
            {
                path: "/seller/create-product",
                element: <CreateProduct />
            },
            {
                path: "/seller/dashboard",
                element: <Dashboard />
            },
            {
                path: '/sellerproduct/:productId',
                element: <SellerProductDetails />
            }
        ]
    }
])