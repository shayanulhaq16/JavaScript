// video 16 and 17


// object ko bananay ke 2 tareeqay :
// 1) singleton (like Object.creat() or through constractor)
// 2)object literals (link normal in JS)


let obj = {
    name: "shayan",
    "full name": "Shayan Ul Haq",
    age: 18,
    isLoggedin: true
}


// // these are two ways to get value of objects
console.log(obj.name);
console.log(obj["name"])

// console.log(obj.full name); we can't exsis this like this because of spacing
// console.log(obj."full name"); we can't also exsis this like this because of spacing
console.log(obj['full name']); // so we have to use this method to exsis this value


const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };
const obj3 = { e: 4, f: 6 };

const combineObj = {...obj1, ...obj2, ...obj3};
console.log(combineObj);


console.log(Object.keys(obj1));
console.log(Object.values(obj2));

console.log(obj1.hasOwnProperty("a"));// it gets key

