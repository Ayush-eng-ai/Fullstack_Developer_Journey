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




// Function Scope



