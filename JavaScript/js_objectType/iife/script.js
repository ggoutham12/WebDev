(function(name){
   console.log("HI THIS IS ",name)
})('Goutham');

function getDetails(){
    return ['Goutham',23,'Software Developer']
}

const details = getDetails();
console.log(details[0]); // John
console.log(details[1]); // 25
console.log(details[2]); // Engineer


// const [name,age,job] = getDetails();
// console.log[name,age,job]
function person(){
    return{
        name : 'Goutham',
        age : 23,
        role : 'Software Developer'
    }
}
const detailsofPerson = person();
console.log(detailsofPerson.role);

// arrow fn
let add =(x,y)=>x+y;

console.log(add(10,20))
