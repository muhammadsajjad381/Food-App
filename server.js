const express = require('express');
const cors = require('cors')
const morgan = require('morgan');
const app = express()
const userRoute = require('./routes/userRoutes');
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
app.use('/api/v1/user', userRoute)
app.use('/api/v1/restaurant', require('./routes/restaurantRoutes'))
app.use('/api/v1/category', require('./routes/categoryRoutes'))
app.get('/', (req, res) => {
    return res
    .status(200)
    .send('<h1>Welcome To the Food App Home</h1>')
})
const PORT = process.env.PORT || 8080
app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`)
})