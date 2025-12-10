

function showEnrolledStudents(){
    fetch("http://localhost:8080/courses/enrolled")
    .then((response) => response.json())  //http response into json object
    .then((students) => {
        const dataTable = document.getElementById("enrolledTable")

        students.forEach(student => {
            var row = `<tr>
            <td>${student.name}</td>
            <td>${student.email_id}</td>
            <td>${student.course_name}</td>
            
            </tr>`

            dataTable.innerHTML+=row;
        });
    })
}