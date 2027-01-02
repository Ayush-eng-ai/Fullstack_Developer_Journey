// Functions in JS
function hello() {
    console.log("hello");

}
hello();

function printName() {
    console.log("apana college");
    console.log("shradha khapra");
}
 
printName();


function print1to5(){
    for(let i = 1; i<=5; i++){
        console.log(i);
    }
}

print1to5();

function isAdult() {
    let age = 18;
    if (age >= 18) {
        console.log("adult");
    } else {
        console.log("not adult");
    }
}
 
isAdult();


// 
function printPoem() {
    console.log("Twinkle Twinkle, little star");

}

function rollDice() {
    let rand = Math.floor(Math.random() * 6) + 1;
    console.log(rand);

}

rollDice();

rollDice();
rollDice();
rollDice();
rollDice();
rollDice();


// Function with Arguments: Values we  pass  to the  function 


function funcName(arg1, arg2) {
    console.log(arg1, arg2)

}

funcName("Ayush",4);



// Practice QS.  : Create a Function that gives us the average of 3 numbers.

function avg_three_number(a, b, c) {
    let average = (a + b + c) / 3;
    console.log(average);
}

avg_three_number(10, 20, 30);

function printTable(n) {
    for(let i = n; i <=n*10; i += n){ console.log(i);
    }                           
}
printTable(4);

function sum(a, b) {
    return a+b;
}


console.log(sum(3, 4));

console.log(sum(sum(3, 5), 6));

// Practice Qs: Create a Function that returns the sum of numbers from 1 to n.

function sum_of_n_number(n) {
    let sum = 0;


    for(let i = 1; i<=n; i++){
        sum  = sum + i; 
    }

    return sum;

}

console.log(sum_of_n_number(56));


// Practice Qs. : Create a Function that returns the concatenation of all strings in an array.

let str = ["hi", "hello", "bye", "Ayush", "raj", "!"];

function concat(str) {
    let result = "";

    for(let i = 0; i <str.length; i++) {
        result +=str[i];

    }
     return result;

}

console.log(concat(str));




// Function Scope: Variables defiend inside a function are not accessible(visible) frome outside the function.

let sum_f= 56;//Global Scope

function calsum(a, b) {
    let sum = a+b; // Function Scope
    console.log(sum);

}

calsum(1, 2);

console.log(sum);



//Block Scope : Variables declared inside a {} block cannot be accessed from outside the block.
{
    let s = 23;
    let p = 34;
    function innerFunc() {
        console.log(s);
        console.log(p);
    }
    innerFunc();

} 


// Practice Qs: What will be the  output?

let greet = "hello"; // Global Scope

function changeGreet() {
    let great = "namsate"; // function scope 
    console.log(greet);
    function innerGreet() {
        console.log(greet); // lexical scope

    }
    innerGreet();

}


 console.log(greet);
 console.log(changeGreet());



 //Function Expressions

//  const variable = function(arg1, arg2) {
//     //do or retrun something
//  }

 const sumv= function(a, b) {
    return a + b;
 }



console.log(sumv(3, 4));


// Higher Order Functions: A Function that does one or both:
            // takes one or multiple functions as arguments
            // returns a function




// Higher Order Functions: Takes one or multiple functions as a arguments

function multipleGreet(func, n) {  // Higher Order Functions
    for(let i =1; i<=n; i++) {
        func();
    }
}

let gree_f = function() {
    console.log("hello");

}

console.log(multipleGreet(gree_f, 2));


// Return a function

function oddEvenTest(request) {
    if( request == "odd") {
        return function(n) {
            console.log(!(n%2 == 0));
        }
    } else if(request == "even"){
        return function(n)  {
            console.log(n%2 == 0);
        }
    } else {
        console.log("wrong request");

    }
}





// Methods : Action that can be performed on an object.


const calculator = {

    num: 55,

    add: function(a, b) {
        return a + b;
    },
    sub: function(a, b) {
        return a-b;
    },

    mul: function(a, b) {
        return a*b;
    }
};

console.log(calculator.add(1,3));


// this Keyword: " This " keyword refers to an object that is executing the current piece of code.



const student  = {
    name: "Ayush",
    age: 19,
    eng: 95,
    math: 94,
    phy: 98,
    getAvg() {
        let avg = (this.eng + this.math +  this.phy) /3;
        consoel.log(avg);
        console.log(`${this.name} got avg marks = ${avg}`);

    }
}


// window object 
function getAvg () {
    console.log(this);

}

// try & catch 
// The try statement allows you to define a block of code to  be tested for errors while it is being executed.

// The catch statement allows you to define a block of code to be executed, if an error occurs in the try block.

try {
    console.log(a);
} catch {
    console.log("variable a doesn't")
}



//Miscellaneous Topics

// Arrow Functions

        // const func = (arg1, arg2) => { function definition};

const sumk= (a, b) => {
    console.log(a+b);
}

console.log(7, 8);


const cube = (n)=> {
    return n*n*n;
}

console.log(cube(7));



// Arrow Functions : Implicit return

// const func = (arg1, arg2) => {value}

const mul = (a, b) => (
    a* b
);


// Set timeout

//setTimeout(function, timeout);

console.log("hi there!");

setTimeout( ()=> {
    console.log("Apna college");

}, 4000);

console.log("welcome to");



// setinterval

// setInterval(() => {
//     console.log("Hi Ayush");
    
// }, 3000);




// let id1 = setInterval(() => {
//     console.log("Hi Ayush");
// }, 4000);



// this with Arrow Functions


const student_1 = {
    name: "Ayush",
    marks: 95,
    prop: this, // global scope
    getName: function () {
        console.log(this);
        return this.name;

    },
    getMarks: () => {
        console.log(this); // parent's scope -> window
        return this.marks;
    
    },

    getInfo1: function () {
        setTimeout(() => {
            console.log(this); // student
        }, 2000);
    }, 
    getInfo2: function () {
        setTimeout(function() {
            console.log(this); // window
        }, 2000);

    }
}


// Practice Qs : write an arrow function that returns the square of a number 'n'.
 const square = (n) => n * n;
 console.log(square(4));


 // Practice Qs: Write  a function that prints "Hello World" 5 times at intervals of  2s each.

let id1 = setInterval(()=>{
    console.log("Hello world");
}, 2000);

setTimeout (()=> {
    clearInterval(id1);
    console.log("clear interval rang");
 },10000);





let arr = [1, 2, 3, 4, 5];

let print = function (el) {
    console.log(el);
};

arr.forEach(print);


let nums = [1, 2, 3, 4, 5];

let double = nums.map((el) => {
    return el * 2;
});

let double1 = nums.map((el) => el * 2);

let students = [
    {name: "Ayush", marks: 95},
    {name: "Raj", marks: 85},
    {name: "Shubham", marks: 75},
    {name: "Rohit", marks: 65},
];

let gpa = students.map((student) => {
    return student.marks / 10;
});

let gpa1 = students.map((student) => student.marks / 10);



// Filter 
// let newArr = arr.filter(some function definition or name);

let nums1 = [2, 4, 1, 3, 4, 4, 5, 5, 5, 7, 14, 23, 13,];
let ans = nums1.filter((el)=>{
    return el % 2 == 0;
})




// Every : Returns true if evry elemnets of array gives true for some function. Else returns false.
            //arr.every(some function definition or name);

let ans1 = [1, 2, 3, 4, 5].every((el) => el > 0); // true
// returns true if every elements of array gives true for some function. Else returns false.
let ans2 = [1, 2, 3, 4, 5].every((el) => el > 3); // false

console.log(ans1);
console.log(ans2);


// Some : Returns true if atleast one elemnets of array gives true for some function. Else returns false.
            //arr.some(some function definition or name);

let ans3 = [1, 2, 3, 4, 5].some((el) => el > 3); // true
let ans4 = [1, 2, 3, 4, 5].some((el) => el > 5); // false

console.log(ans3);
// console.log(ans4);


// Reduce : Reduces the array to a single value based on some function.
            // arr.reduce(some function definition or name, initial value);  or

            //arr.reduce( reducer function with variables for (accumulator, current element, current index, array), initial value);

let ans5 = [1, 2, 3, 4, 5].reduce((acc, el) => {
    return acc + el;
}, 0); // 15

let ans6 = [1, 2, 3, 4, 5].reduce((acc, el) => {
    return acc * el;
}, 1);  //120    


// Reduce : Finding Maximum in array

let ans7 = [1, 2, 3, 4, 5].reduce((acc, el) => {
    if(el > acc) {
        return el;  
    } else {
        return acc;
    }
}, 0); // 5

//Practice Qs: Check if all numbers in our array are multiples of 10 or not.

let nums2 = [10, 20, 30, 40, 50];
let allMultiplesOf10 = nums2.every((el) => el % 10 === 0);
console.log(allMultiplesOf10); // true

//practice Qs: Create a function to find the  min number in an array using reduce.

function findMin(arr) {
    return arr.reduce((min, el) => {
        return el < min ? el : min;
    }, Infinity);
}

let nums3 = [5, 2, 9, 1, 7]; 

let minNumber = findMin(nums3);
console.log(minNumber); // 1

//Default Parameters: Default parameters allow named parameters to be initialized with default values if no value or undefined is passed.

function greet(name = "Guest") {
    console.log(`Hello, ${name}!`);
}

greet(); // Hello, Guest!
greet("Ayush"); // Hello, Ayush!


// Spread Operator: The spread operator allows an iterable such as an array or string to be expanded in places where zero or more arguments (for function calls) or elements (for array literals) are expected.

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];

let arr3 = [...arr1, ...arr2];
console.log(arr3); // [1, 2, 3, 4, 5, 6]

 




