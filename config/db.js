const mongoose = require('mongoose')

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log(`DATABASE is connected, ${mongoose.Connection.host}` )
    } catch (error) {
        console.log('DB is not connected', error)
    }
}

module.exports = connectDB