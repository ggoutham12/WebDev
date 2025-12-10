let contact ={
   name: 'goutham',
   age : 23,
   phone : 8608332639,

   cmpdetails : {
       role : 'Product Engineer',
       salary : 28500,
       city : 'chennai'

       
   }
   
}
console.log(contact.name );

let name = 'Goutham'
let msg = `Hi Iam ${name}. `

console.log(msg);

function Person(){
   let age ='';
   let name12 ='';
}
//constructor
function Person(age, name12) {
    this.age = age;
    this.name12 = name12;
}

// Creating an instance of Person
let person = new Person(23, 'Goutham');

console.log("Hi, I am " + person.name12 + " and I am " + person.age + " years old.");