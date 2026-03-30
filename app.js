const StudentSchema = require('./Schema/studentSchema');
const studentRoutes = require('./routes/studentRoutes');
const express = require('express');
const app = express();

StudentSchema();

app.use(express.json());

app.use('/',studentRoutes);

app.listen(3000,()=>{
    console.log('Server started');
})