
const studentForm = document.getElementById("studentForm");
const message = document.getElementById("message");
const studentList = document.getElementById("studentList");

let students=JSON.parse(localStorage.getItem("students")) || []


studentForm.addEventListener("submit",function(event){
    event.preventDefault()

    let name=document.getElementById("name").value.trim()
    let email=document.getElementById("email").value.trim()

    let emailpattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if(!name || !email){
        message.textContent="All fields are required"
        message.style.color="red"
        return
    }
    if(!emailpattern.test(email)){
        message.textContent="Enter a valid email!"
        message.style.color="red"
        return
    }

    let student={
        name:name,
        email:email
    }
    students.push(student)
    
    localStorage.setItem("students",JSON.stringify(students))
    message.textContent="student registration successful"
    message.style.color="green"

    studentForm.reset()
    displayStudent()
})
displayStudent()


function displayStudent(){
    studentList.innerHTML=""
    students.forEach((student,index) => {
        let li=document.createElement("li")        
        li.textContent=student.name+ " " +student.email

        let deleteBtn=document.createElement("button")
        deleteBtn.textContent="Delete"
        deleteBtn.addEventListener("click",function(){
            students.splice(index,1)
            localStorage.setItem("students",JSON.stringify(students))
            displayStudent()
            message.textContent="student registration deleted"
        })
        li.appendChild(deleteBtn)
        studentList.appendChild(li)
    });
}
