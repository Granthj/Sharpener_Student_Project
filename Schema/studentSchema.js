const db = require('../utils/db');

const Student = ()=>{
    db.query(`CREATE TABLE IF NOT EXISTS STUDENT_DETAILS (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(50) NOT NULL,
        email VARCHAR(50) NOT NULL,
        age INT NOT NULL
    )`);
    console.log('Student Schema called');
};

module.exports = Student;
