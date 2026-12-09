// There are two types of memory in the simplified JS memory model.
// 1) Stack: Stores primitive values directly.
// 2) Heap: Stores objects, while variables hold references to them.


let nameOne = "shayan"; // shayan
let nameTwo = nameOne; // shayan

console.log(nameOne);
console.log(nameTwo);
nameTwo = "affan" // affan but nameOne stay "shayan"

console.log(nameOne);
console.log(nameTwo);



let arrayOne = ["sarib", "saleem"]; // [ 'sarib', 'saleem' ]
let arrayTwo = arrayOne; // [ 'sarib', 'saleem' ]

console.log(arrayOne);
console.log(arrayTwo);
arrayTwo[0] = "babar"; // both are [ 'babar', 'saleem' ] because of reference

console.log(arrayOne);
console.log(arrayTwo);

