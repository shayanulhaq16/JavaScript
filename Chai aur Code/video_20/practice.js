function functObj(obj) {
    return `My name is ${obj.fullName} and my age is ${obj.age}`
}

let obj1 = {
    fullName: "Shayan",
    age: 18
}

console.log(functObj(obj1))

function funcArr(arr) {
    return `My favitote fruit is ${arr[0]} and My second favirote fruit is ${arr[1]}`
}

let arr1 = ["Apple", "Graps"]

console.log(funcArr(arr1));







function learnRestOperator(val1, val2, ...price) { // rest operator
    console.log(val1, val2); // 1 2
    return price; // [3,4,5,]
}

console.log(learnRestOperator(1, 2, 3, 4, 5));
