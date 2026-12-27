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








