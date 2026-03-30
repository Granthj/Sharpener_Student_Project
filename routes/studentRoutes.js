const StudentController = require('../controllers/studentConroller');
const express = require('express');
const router = express.Router();


router.post('/students',StudentController.studentPost);
router.get('/students',StudentController.studentGet);
router.get('/students/:id',StudentController.studentGetById);
router.put('/students/:id',StudentController.studentUpdateById);
router.delete('/students/:id',StudentController.studentDeleteById);

module.exports = router;