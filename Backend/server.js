
import 'dotenv/config'
import app from './src/app.js'
import connectDB from './src/config/db.js'

const PORT = process.env.PORT || 5000

try {
    await connectDB()
    app.listen(PORT, () => {
        console.log(`server is running on port ${PORT}`);
    })
} catch (error) {
    console.log('Failed to start server', error);
}