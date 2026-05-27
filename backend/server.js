const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

const authRoute = require('./routes/auth.route');
const taskRoute = require('./routes/task.route');

const app = express();
dotenv.config();
app.use(cors());
app.use(express.json());


const Port = process.env.PORT || 5000;

mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('Connected to MongoDB');
})
.catch((err) => {
    console.error('Error connecting to MongoDB', err);
});
 
app.use('/auth',authRoute);
app.use('/tasks',taskRoute);

app.listen(Port, () => {
    console.log(`Server is running on port ${Port}`);
});