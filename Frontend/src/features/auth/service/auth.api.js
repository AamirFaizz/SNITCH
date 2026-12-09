
import axios from 'axios'

const AuthApi = axios.create({
    baseURL: 'http://localhost:3000/api/auth',
    withCredentials: true
})

export async function register({fullName, email, contact, password, isSeller}) {
    const response = await AuthApi.post('/register', {fullName, email, contact, password, isSeller})

    return response.data
}