let user = {
    name : 'Goutham',
    age : 23,
    role : 'Jr product engineer',

    set setName(name){
        this.name = name;
    },
    get getName(){
        return this.name
    },
};

let jobDesc = {
    __proto__:user,
    salary : 28500,
    experience : '4 moths',
};
jobDesc.setName= 'Goutham G'

console.log(user);
console.log(jobDesc);

// constructor
function person(fname, lname){
    this.fname =fname;
    this.lname = lname;
 }
let Person = new person('Goutham', 'Gopinathan');
console.log(" fname : "+Person.fname+ " lastname: "+Person.lname);


// prototypal inheritance

let parentObj = {
     obj : 'parent object',
     greet : function(){
        console.log(" Hi from parent object !!")
     }
}
let child = Object.create(parentObj);

child.sayHi = function(){
   console.log(" Hi from child object !!");
}

child.greet();
child.sayHi();

class person{
    constructor(name){
        this.name = name;
    }
}