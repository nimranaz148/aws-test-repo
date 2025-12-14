require('dotenv').config();
const express = require('express');
const userRoutes = require('./routes/user.routes');
const { connectMongoDb } = require("./db/connection");

const app = express();
const PORT = process.env.PORT || 3000;

//-------------------------MongoDB Connection------------------------//
connectMongoDb(process.env.MONGODB_URL);


//------------------------Middleware------------------------//  
app.use(express.json());


//------------------------Healthcheck Route------------------------//
app.get('/', (req, res) => {
    res.status(200).send('Healthcheck pass : Server is active!');

})

app.use('/user', userRoutes);



app.listen(PORT, () =>{console.log(`Server is running on port ${PORT}`);})