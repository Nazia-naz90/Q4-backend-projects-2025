const {students} = require("../model/students_data")

exports.getAllstudents = (request,response)=>{
    response.json(students)
}

exports.getAllstudentsById = (request,response)=>{
    const studentsid =request.params.studentsid;
    const studentFound =students.find((e)=>{return e.id == studentsid})

    if(!studentFound){
        return response.status(404).json({"Error":`'id':${studentsid} Not Found...❌`})
    }
    else{
        response.json(studentFound)
    }
}

exports.createStudent = (request,response)=>{
    const {name,age,subject} = request.body;

    if (!name || name == ""){
        return response.status(400).json({"Error": `❌  Name is required ....` })
    }
    else if (!age || age == ""){
        return response.status(400).json({"Error": `❌ Age is required ....`})
    } 
    else if (!subject || subject == ""){
        return response.status(404).json({"Error": `❌ Subject is required ....`})
    }
    else {
        const newStudent = students.length + 1
        students.push({id:newStudent,name,age,subject});
        response.status(201).json(students)
    }
}

exports.updateStudent = (request, response) => {
    const studentsid = parseInt(request.params.studentsid);
    const updates = request.body;
    
    // Find the book index
    const studentIndex = students.findIndex((student) => student.id === studentsid);
    
    if (studentIndex < 0) {
        return response.status(404).json({"Error": `Student with 'id': ${studentsid} Not Found...❌`});
    }
    
    // Validate that at least one field is provided for update
    const allowedFields = ['name', 'age', 'subject'];
    const providedFields = Object.keys(updates);
    const isValidUpdate = providedFields.some(field => allowedFields.includes(field));
    
    if (!isValidUpdate) {
        return response.status(400).json({
            "Error": "❌ At least one valid field (name, age, or subject) is required for update"
        });
    }
    
    // Validate individual fields if provided
    if (updates.name !== undefined && (!updates.name || updates.name === "")) {
        return response.status(400).json({"Error": "❌ name cannot be empty"});
    }
    
    else if (updates.age !== undefined && (!updates.age || updates.age === "")) {
        return response.status(400).json({"Error": "❌ age cannot be empty"});
    }

    else if (updates.subject !== undefined && (!updates.subject || updates.subject === "")) {
        return response.status(400).json({"Error": "❌ subject cannot be empty"});
    }
    else {
        // Perform the update
        students[studentIndex].name = updates.name;
        students[studentIndex].age = updates.age;
        students[studentIndex].subject = updates.subject;
    }
    
    response.json({
        "message": `Student with id ${studentsid} updated successfully ✅`,
        "student": students[studentIndex]
    });
}

exports.deleteStudent = (request,response)=>{
    const studentsid = parseInt(request.params.studentsid);
    // Find the student index
    const studentIndex = students.findIndex((student) => student.id === studentsid);

    if (studentIndex === -1){
        return response.status(404).json({"Error": `student with 'id': ${studentsid} Not Found... ❌`});
    }
    // Remove the student from the array
    const deleteStudent = students.splice(studentIndex, 1)[0];
    response.json({
        "message": `student with id ${studentsid} deleted successfully ✅`,
        "deleteStudent" : deleteStudent
    })
}