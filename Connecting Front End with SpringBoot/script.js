// function getStudents(){
//     alert (" Show Students Button Called...");
// }

fetch("http://localhost:8080/students") //API ENDPOINT
.then((response) => response.json()) // JSON CONVERSION
.then((data) => console.log(data)); //LOGGING THE DATA 