const db = require('../utils/db');

const studentPost = async(req,res)=>{

    try{
        const {name,email,age} = req.body;
        const postQuery = `INSERT INTO STUDENT_DETAILS (name,email,age) VALUES (?,?,?)`;
    
        await db.execute(postQuery,[name,email,age]);

        res.status(200).send('STUDENT DATA IS POSTED');
    }
    catch(err){
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};

const studentGet = async(req,res) =>{
    try{

        const getQuery = `SELECT * FROM STUDENT_DETAILS`;
        const [result] = await db.execute(getQuery);

        res.status(200).json(result);
    }
    catch(err){
        console.log(err);
        res.status(400).send('Something went wrong');
    }
};
const studentGetById = async(req,res)=>{
    try{
        const {id} = req.params;
        const getByIdQuery = `SELECT * FROM STUDENT_DETAILS WHERE id = ?`;
    
        const [result] = await db.execute(getByIdQuery,[id]);
    
        res.status(200).json(result);
    }
    catch(err){
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};
const studentUpdateById = async(req,res)=>{
    try{
        const {id} = req.params;
        const {name,email,age} = req.body;

        const putByIdQuery = `UPDATE STUDENT_DETAILS SET name = ?, email = ?, age = ? WHERE id = ?`;
    
        const result = await db.execute(putByIdQuery,[name,email,age,id]);
        
        console.log(result)
        res.status(200).json(result[0]);
    }
    catch(err){
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};
const studentDeleteById = async(req,res)=>{
    try{
        const {id} = req.params;

        const deleteByIdQuery = `DELETE STUDENT_DETAILS WHERE id = ?`;
    
        const [result] = await db.execute(deleteByIdQuery,[id]);
    
        res.status(200).json(result);
    }
    catch(err){
        console.log(err);
        res.status(500).send('Something went wrong');
    }
};

module.exports = {
    studentPost,
    studentGet,
    studentGetById,
    studentUpdateById,
    studentDeleteById
}
