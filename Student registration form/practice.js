
const studentForm = document.getElementById("studentForm");

const studentName = document.getElementById("name");
const studentEmail = document.getElementById("email");

const message = document.getElementById("message");
const studentList = document.getElementById("studentList");

let students = JSON.parse(localStorage.getItem("students")) || [];

function displayStudents() {

    studentList.innerHTML = "";

    students.forEach(function(student, index) {

        const li = document.createElement("li");

        li.textContent = student.name + " - " + student.email;

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";

        deleteBtn.addEventListener("click", function() {

            deleteStudent(index);

        });

        li.appendChild(deleteBtn);

        studentList.appendChild(li);

    });

}

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = studentName.value.trim();
    const email = studentEmail.value.trim();

    const student = {
        name: name,
        email: email
    };

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    message.textContent = "Student registered successfully!";

    studentForm.reset();

    displayStudents();

});

function deleteStudent(index) {

    students.splice(index, 1);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();

    message.textContent = "Student deleted successfully!";

}

displayStudents();
