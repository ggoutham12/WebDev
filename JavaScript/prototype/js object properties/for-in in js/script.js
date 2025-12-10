// For - in loop to use while iterating over objects rather than arrays

let person = {
    name : 'Goutham',
    role : 'Jr. Software Engineer',
    salary : 30000,
};

for(let key in person){

    console.log(key+ " : "+person[key])
}