// ------------ Students Routes -----------------
const express = require("express");
const {students} = require("../model/students_data");
const { request } = require("http");
const router = express.Router();
const {getAllstudents,getAllstudentsById,createStudent,updateStudent,deleteStudent} = require("../controllers/student.controller");

// ------------- Get Rout (Only to Read Data)
router.get("/", getAllstudents);

// ------------- Get Rout by ID (Only to Read Data)
router.get("/:studentsid",getAllstudentsById);

// ------------- Post Rout (Only to Create Data)
router.post("/",createStudent);

// ----------- Patch Rout (Only to Update Data)
router.patch("/:studentsid", updateStudent);

// ------------- Delete Rout (Only to Delete Data)
router.delete("/:studentsid",deleteStudent);

module.exports = router;