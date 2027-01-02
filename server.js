const express = require('express');
const cors = require('cors')
const morgan = require('morgan');
const app = express();
const  connectDB  = require('./config/db');
require('dotenv').config()
 

connectDB()
// middleware 
app.use(express.json())
app.use(cors())
app.use(morgan('dev'))

// app.use('/api/v1', router )
app.use('/api/v1/auth', require('./routes/authRoutes'))
// app.use('/api/v1/auth', require('./routes/authRoutes'))
app.use('/api/v1/user', require('./routes/userRoutes'))
app.use('/api/v1/restaurant', require('./routes/restaurantRoutes'))
app.use('/api/v1/category', require('./routes/categoryRoutes'))
app.use('/api/v1/food', require('./routes/foodRoutes'))
app.use('/api/v1/order', require('./routes/orderRoutes'))
app.get('/', (req, res) => {
    return res
    .status(200)
    .send('<h1>Welcome To the Food App Home</h1>')
})
const PORT = process.env.PORT || 8080
app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`)
})