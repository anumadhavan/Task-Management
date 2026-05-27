const express = require('express');
const auth = require('../middleware/auth.middleware');
const {getTask,createTask,updateTask,deleteTask,updateStatus} = require('../controllers/task.controller');


const router = express.Router();

 router.use(auth);

 router.get('/',getTask);
 router.post('/',createTask);
 router.put('/:id',updateTask);
 router.delete('/:id',deleteTask);
 router.patch('/:id',updateStatus);


module.exports = router;