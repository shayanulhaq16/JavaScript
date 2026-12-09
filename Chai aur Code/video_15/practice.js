let arrayOne = ["Shayan", "Saleem", "Ali", "Huzaifa"];

let arrayTwo = ["Areesha", "Salma", "Laiba"];



let useabaleArray = [...arrayOne, ...arrayTwo]
console.log(useabaleArray);


let myname = "Shayan";
let nameArray = Array.from(myname);
console.log(myname, nameArray)



// ...arrayName is a spear operator that is very used in real industries.
// Array.from(string) creat a array
// Array.of(value, value, ...) creat a array