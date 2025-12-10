function greeting(){
    let msg ='Hello'

    function sayHi(){
        console.log(msg)
    }
    return sayHi
}
let hi = greeting();
hi();

// here in the function sayHi , im getting msg from greeting fn 
// using hi as a reference to get greeting function