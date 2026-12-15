
// Get HTML Elements
const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");
const searchStudent = document.getElementById("searchStudent");
const totalStudents = document.getElementById("totalStudents");

const submitButton = studentForm.querySelector("button");

// Store student records
let students = JSON.parse(
    localStorage.getItem("students")
) || [];
let editingStudentId = null;

// Save Student Records
function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

}


// Display Student Records
function displayStudents(records = students) {

    studentTableBody.innerHTML = "";

    totalStudents.textContent = students.length;

    if (records.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 6;
        cell.textContent = "No student records found.";

        row.appendChild(cell);
        studentTableBody.appendChild(row);

        return;
    }

    records.forEach(function(student) {

        const row = document.createElement("tr");

        const studentData = [
            student.studentId,
            student.fullName,
            student.course,
            student.yearLevel,
            student.email
        ];

        studentData.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Action Buttons
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";

        editButton.addEventListener("click", function() {
            editStudent(student.studentId);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.studentId);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        studentTableBody.appendChild(row);
    });
}


// Add and Update Student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        studentId: document.getElementById("studentId").value.trim(),
        fullName: document.getElementById("fullName").value.trim(),
        course: document.getElementById("course").value.trim(),
        yearLevel: document.getElementById("yearLevel").value,
        email: document.getElementById("email").value.trim()
    };

    if (editingStudentId === null) {

        // Check Duplicate Student ID
        const duplicate = students.some(function(item) {
            return item.studentId === student.studentId;
        });

        if (duplicate) {
            alert("Student ID already exists!");
            return;
        }

        students.push(student);

        alert("Student added successfully!");

    } else {

        // Update Existing Student
        const index = students.findIndex(function(item) {
            return item.studentId === editingStudentId;
        });

        if (index !== -1) {
            students[index] = student;
        }

        alert("Student updated successfully!");

        editingStudentId = null;
        submitButton.textContent = "Add Student";
    }

    saveStudents();

    studentForm.reset();

    displayStudents();
});


// Search Student
searchStudent.addEventListener("input", function() {

    const searchValue = searchStudent.value.toLowerCase();

    const filteredStudents = students.filter(function(student) {

        return (
            student.studentId.toLowerCase().includes(searchValue) ||
            student.fullName.toLowerCase().includes(searchValue) ||
            student.course.toLowerCase().includes(searchValue)
        );

    });

    displayStudents(filteredStudents);
});


// Edit Student
function editStudent(studentId) {

    const student = students.find(function(item) {
        return item.studentId === studentId;
    });

    if (!student) return;

    document.getElementById("studentId").value = student.studentId;
    document.getElementById("fullName").value = student.fullName;
    document.getElementById("course").value = student.course;
    document.getElementById("yearLevel").value = student.yearLevel;
    document.getElementById("email").value = student.email;

    editingStudentId = studentId;

    submitButton.textContent = "Update Student";

    studentForm.scrollIntoView({
        behavior: "smooth"
    });
}


// Delete Student
function deleteStudent(studentId) {

    const confirmed = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmed) return;

    students = students.filter(function(student) {
        return student.studentId !== studentId;
    });

    saveStudents();

    displayStudents();

    alert("Student deleted successfully!");
}


// Initial Display
displayStudents();
