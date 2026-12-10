// IIFE (Immediately Invoked Function Expression)
// A function that runs immediately after being created.

// Normal Function IIFE
(function () {
    console.log("DB CONNECTED");
})(); // () at the end runs the function immediately. and we must have to put ";". 

// Arrow Function IIFE
(() => {
    console.log("DB 2 CONNECTED");
})(); // Arrow function also runs immediately.

// Use: To run a function immediately without calling it separately.


























// IIFE is not used very often in modern JavaScript.