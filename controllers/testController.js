const testUserController = (req, res) => {
try {
    res.status(200).send({
        success: true,
        message: 'User Data Received'
    })
} catch (error) {
   console.log('Error in Test API', error);

        res.status(500).send({
            success: false,
            message: 'Internal Server Error'
        })
}
}

module.exports = { testUserController }