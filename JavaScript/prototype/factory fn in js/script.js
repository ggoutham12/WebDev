function person(name , age){
    return{
        name : name,
        age : age,

        greet : function(){
            console.log("Hi iam "+person.name+ " and iam "+person.age+ " years old !")
        }
    }
}
const person1 =  person("Goutham",23);
person1.greet();

/* A Factory Function is simply a regular function that returns an object. 
 Instead of using class or new, we use functions to create and return objects. */

// JS object literal


function machine(year, statusOfMachine){
    return{
        year,
        statusOfMachine
    }
}
let Machine = machine(1979,'Rare')
console.log("manufactured year "+Machine.year+ " status of machine "+Machine.statusOfMachine);

// Object literal , we can make use of return statement followed by just name without property 