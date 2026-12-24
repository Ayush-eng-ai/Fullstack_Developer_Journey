// // console.log("I Love Coding")
// // console.log("Ayush Rajput")

// // //Arithmetic Operators
// // let a = 10;
// // let b = 24;
// // console.log(`Sum of Two Number: ${a+b}sum`);
// // console.log(`Subtract of two Number : ${a-b}`);
// // console.log(`Product of  two number: ${a*b}`);
// // console.log("befor my if  statement ");
// // let age = 23;
// // if(age>= -18) {
// //     console.log("you can vote");

// // }

// // console.log("after my if statment");

// //Conditional Statements
// console.log("Conditional Statements");
// let age = 14;
// if(age>=18) {
//     console.log("you can vote");
//     console.log("you can drive");
// }
// else if(age<16) {
//     console.log("you cannot vote or drive");
// }
// console.log("after my if statment");

// let firstName = "Ayush";
// if(firstName == "Ayush") {
//     console.log("Hello Ayush");
// }




// // Practice Qs: traffic light system
// //  Create a traffic light system that  shows what to do based on color.
// let trafficLight = "yellow";


// if(trafficLight == "red") {
//     console.log("Stop");
// }
// else if(trafficLight == "yellow") {
//     console.log("Get Ready");
// }
// else {
//     console.log("Go");
// }
//  // Practice Qs: Check if a number is even or odd
// let number = 5;
// if(number % 2 == 0) {
//     console.log("Even Number");
// }
// else {
//     console.log("Odd Number");
// }


// //Practice Qs: Create  a System to  calculate popcorn price based on the  size customer asked for:
//     // If size is 'XL', price is 250
//     // If size is 'L', price is 200
//     //If size is 'M', price is 150
//     //If size is 'S', price is 100

// let size = "L";
// if(size == "XL") {
//     console.log("Price is 250");
// }
// else if(size == "L") {
//     console.log("Price is 200");
// }
// else if(size == "M") {
//     console.log("Price is 150");
// }
// else {
//     console.log("Price is 100");
// }

// //Nested If Else Statement
// let marks = 5;
// if(marks >= 90) {
//     console.log("Grade A");
//     if(marks >= 95) {
//         console.log("You are topper");
//     }
// }
// else if(marks >= 80) {
//     console.log("Grade B");
// }
// else {
//     console.log("Grade C");
// }


// //Logic Operators: Logical Operators to combine expressions
// // AND (&&), OR (||), NOT (!)
// let age1 = 20;
// let age2 = 25;
// let age3 = 30;
// if (age1 >= 18 && age2 >= 18 && age3 >= 18) {
//     console.log("All are eligible to vote");
// }
// else {
//     console.log("All are not eligible to vote");
// }

// //Practice Qs: Check if a number is positive, negative or zero`
// let num = 0;
// if(num > 0 || num == 0) {
//     console.log("Positive Number");
// }
// else if(num < 0) {
//     console.log("Negative Number");
// }
// else {
//     console.log("Zero");
// }

// let num1 = 10;
// let num2 = 20;
// if(num1 >= 10 && num2 <= 20) {
//     console.log("Both numbers are within the specified range");
// }
// if(num1 < 10 || num2 > 20) {
//     console.log("At least one number is outside the specified range");
// }

// if(!(num1 == 10)) {
//     console.log("num1 is not equal to 10");
// }        
  
// //Practice Qs: A " Good string"  is a string that starts with the letter 'a' & 
// // has a length > 3. Write a Program to find if a string is good or not. 
//  let str = "apple";
// if(str[0] == 'a' && str.length > 3) {
//     console.log("Good String");
// }
// else {
//     console.log("Not a Good String");
// }

// if(str[0] == 'a' || str.length > 3) {
//     console.log("Good String");
// }

// //Practice Qs: A " Good string"  is a string that starts with the letter 'a' &
// // has a length > 3. Write a Program to find if a string is good or not.
// let str1 = "apple";
// if(str1[0] == 'a' && str1.length > 3) {
//     console.log("Good String");
// }
// else {
//     console.log("Not a Good String");
// }   

// //Practice Qs: A " Good string"  is a string that starts with the letter 'a' &
// // has a length > 3. Write a Program to find if a string is good or not.
// let str2 = "apple";
// if(str2[0] === 'a' && str2.length > 3) {
//     console.log("Good String");
// }
// else {
//     console.log("Not a Good String");
// }   


// //Pridict the output of the following code snippet:
// let predictedNum = 12;

// if(predictedNum % 3 ===0 && ( ( predictedNum + 1 == 15) || (predictedNum - 1 == 11))) {
//     console.log("Condition is true");
// }
// else {
//     console.log("Condition is false");
// } // output: Condition is true



// // Truthy and Falsy Values in JavaScript
// // Falsy Values: false, 0,-0, 0n(BigInt value), ""(empty string), null, undefined, NaN
// // Truthy Values: true, 1, "string", [], {}, function() {}, etc.

// if("") {
//     console.log("This is a truthy value");
// } else{
//     console.log("This is a falsy value");
// }

// if(0) {
//     console.log("This is a truthy value");
// } else{
//     console.log("This is a falsy value");
// }


// if(" ") {
//     console.log("This is a truthy value");
// } else{
//     console.log("This is a falsy value");
// }
// if("Ayush") {
//     console.log("This is a truthy value");
// } else{
//     console.log("This is a falsy value");
// }



// if(1) {
//     console.log("This is a truthy value");
// } else{
//     console.log("This is a falsy value");
// }




// let string = "";

// if(string) {
//     console.log("This is a truthy value");
// } else{
//     console.log("This is a falsy value");
// }

// let number1 = 0;
// if(number1) {
//     console.log("This is a truthy value");
// } else{
//     console.log("This is a falsy value");
// }   

// //Switch Statement: A switch statement is used to perform different actions based on different conditions.

// // Used when  we  have  some fixed  values that we need to compare to.

// let color = "yellow";

// switch(color) {
//     case "red":
//         console.log("Stop");
//         break;
//     case "yellow":
//         console.log("Get Ready");
//         break;
//     case "green":
//         console.log("Go");
//         break;
//     default:
//         console.log("Invalid Color");
// }   

// // Practice Qs: use switch statement to print the day of the week using a number variable  'day' with values 1 to 7. 1 = monday, 2 = Tuesday, 3 = Wednesday, 4 = Thursday, 5 = Friday, 6 = Saturday, 7 = Sunday. If the value of 'day' is not between 1 and 7, print "Invalid Day".

// let day = 8;

// switch(day) {
//     case 1:
//         console.log("Monday");
//         break;
//     case 2:
//         console.log("Tuesday");
//         break;
//     case 3:
//         console.log("Wednesday");
//         break;
//     case 4:
//         console.log("Thursday");
//         break;
//     case 5:
//         console.log("Friday");
//         break;
//     case 6:
//         console.log("Saturday");
//         break;
//     case 7:
//         console.log("Sunday");
//         break;
//     default:
//         console.log("Invalid Day");
// }   


// // Alert & Prompt: Alert is used to display a message to the user in a dialog box. Prompt is used to get input from the user in a dialog box.
// // let userName = prompt("Enter your name:");
// // alert(`Hello ${userName}`);

// alert("Hello Ayush");
// console.log("Hello Ayush");
// console.error(" this is an error message");

// console.warn(" this is a warning message");
// let FirstName = prompt("Enter your name:");
// let LastName = prompt("Enter your last name:");
// console.log(`Hello ${FirstName} ${LastName}`);


// // String Methods: let msg = " Hello World";

// // str.trim() - removes whitespace from both ends of a string
// let msg = " Hello World ";
// // let msg = " Hello World ";
// console.log(msg.trim()); // Output: "Hello World"

// // String are Immutable in JS

// // No  changes can be made to the original strings.
// // Whenever we do try to make a change, a new string is created and old one remains same.


// // String Methods: let str = "Random string";
// let Sstr = "Random string";
// console.log(Sstr.toUpperCase()); // Output: "RANDOM STRING"
// console.log(Sstr.toLowerCase()); // Output: "random string"

// // String Methods with Arguments: let str = "Hello World";
// // indexof() - returns the index of the first occurrence of a specified value in a string. If the value is not found, it returns -1.

// let Sstr1 = "I love World";
// console.log(Sstr1.indexOf("World"));
// console.log(Sstr1.indexOf("world")); // Output: -1 (case-sensitive)
// console.log(Sstr1.indexOf("o")); // Output: 4 (first occurrence of "o")



// // Method Chaining: We can chain multiple string methods together to perform complex operations on strings.
// //Using one method after another. Order of execution is from left to right. The output of one method becomes the input for the next method. (str.toUpperCase().trim())

// let str3 = "   i love ayush     "
// console.log(str3.toUpperCase().trim())

// //slice: Return a part of the  original string as a new string.

// let str4= "iloveAyush"

// console.log(str4.slice(4))



// // Replace: Searches a value in the  string & returns a new string with the value replaced.

// let str5 = "IlOVECODING";

// rep = str5.replace("love","do") 
// print(rep)


// rep2 = str5.replace("I","My")

// console.log(rep2)
// let str6 = "ILove my india"
// console.log(str6.slice("india", "Ayush"))



// //Arrays : Type of  Data Structure 

// //Practice QS : For the given  start  of an array, change it to final from using  methods.

//         // start : ['January', 'july', 'March', 'august']

//         // Final : ['July', 'June', 'march', 'august']

// let months = ['january', 'July', 'March', 'august']

// months.sift();
// months.sift();
// months.unshift("june");
// months.unshift("July")
// months.push("December");
// months.pop();

// //Array Methods: 
// // indexof : return index of something
// let primary = ["red", "yellow", "blue"]

// primary.indexOf("yellow");

// // include: search for a value
// primary.includes("red");

// //Concat: merge 2 arrays 

// let pimary1  = ["red", "yellow", "blue"];
// let secondary = ["orange", "green", "voilet"];

// console.log(primary1.concat(secondary));


// // reverse: reverse an array
// console.log(primary1.reverse());

// //slice: copies a portion of an array

// let colors = ["red", "yellow", "blue", "orange", "pink", "white"];

// colors.slice();
// colors.slice(2);
// colors.slice(2, 3);

// colors.slice(-2);

// //splice: removes / replaces / add elements in place
//         //splice(start, deletecCount, item0...itemN)

// console.loge(colors.splice(4));
// console.loge(colors);
// console.loge(splice(0, 1));
// console.loge(splice(0, 1, "black", "grey"));
// console.loge(colors.splice(3));


// // sort : sorts an array

// let days = ["monday", "sunday","wednesday", "tuesday"];
// console.loge(days.sort());

// let count = [1, 6,4,7,6,7,8,9];



// // Array References
// let arr1 = [1]
// let arr2 = [1]
// aa1 === arr2 
// let arr3 = ['a','b'];
// let arrcopy = arr;

// arr === arrcopy

// arr.push('d');


// // Constant Arrays

// const arr4 = [1, 2, 3, 4];


// // Nested Arrays : array of arrays also called  multi dimantional
// let nums = [[2, 4], [3, 5], [4, 8]];

// console.loge(nums)

// nums

// nums.length
// nums[0]
// nums[0][1];

// //Parctice QS: Create a nested array to show the following tic-tac-toe game state.
// let n_arra = [["X", null, "0"], [null, "X", null], ["0", null, "X"]];
// console.log(n_arra)

// n_arra[0][1] = "0"


// // For loop
//         //for(initialisation; condition; updation)
//         //{do something}


// for (let i=1; i<=5; i++ ){
//     console.log(i);
// }

// // Infinite loop :  never stoping loop 
//     //for (let 1= 1; i>=3; i++)
//     //for(let j=1; j<=3; j--){
//     //    console.log(j);
//     //}

// // Nested for Loop

// for (let i=1; i<=3; i++){
//     console.log(`output Outer Loop ${i}`)
//     for(let j=1; j<=3; j++){
//         console.log(j);
//     }
// }

// // While loop
//                 //Intilize let i = 1;
//                 //while(condition){
//                     // do something
//                     //}

// let i =1;
// while(i<=5) {
//     console.log(i);
//     i++;
// }

// // Favorite Movie

// let fav_movie = "Avtar";

// let guess = prompt("Enter a Favrate Movie: ");

// while((guess != fav_movie) && (guess != 'quit')){
    
//     guess = prompt("Wrong try again : Enter a Favrate Movie: ");
// }

// if(guess == fav_movie) {
//     console.log("congrats!!");
// }else{
//     console.log("you quit")
// }


// // Break Keyword  How it work 
// let n = 1;
// while(n<=5){
//     if(n == 3){
//         break;
//     }
//     console.log(n);
//     i++;

// }

// console.log("We used break at 3");


// // Loop with Arrays

// let fruits = ["mango", "apple", "banana", "litchi", "orrange"];

// fruits.push("pineapple");


// for(let i = 0; i <fruits.length; i++) {
//     console.log(i, fruits[i0]);   
// }

//         // Nested loops with Nested Arrays 

// let heroes = [["ironeman", "spiderman", "thor"], ["superman", "wonder woman", "flash"]];

// for (let i =0; i < heroes.length; i++){
//     console.log(`List # ${i}`);
//     for (let j = 0; j < heroes[i].length; j++){
//         console.log(heroes[i][j]);
    
//     }
// }


// // for of loop

//         //for (element of collection){
//         //do something
//         //}

// for (fruit of fruits){
//     console.log(fruit);

// }

// for (char of "AyushRajput"){
//     console.log(char);
// }

// // Nested for of loop

// for(list of heroes){
//     for(hero of list){
//         console.log(hero);
//     }
// }



// //## Todo App 
//         // list - to show all todos
//         // add - to add a todo
//         //delete - to delete task
//         // quit  - to exit the todo 


// let todo = [];

// let req = prompt("please enter your request");

// while(true) {
//     if (req =='quit'){
//         console.log(("quitting app"));

//     }

//     if(req =  l){
//         console.log("------------");
//         for(let i=0; i<todo.length; i++) {
//             console.log(i, todo[i]);
//         }
        
//         console.log("----------");

//     }else if(req =="add"){
//         let task = prompt("please enter the task you wont to add");
//         todo.push(task);
//         console.log("task added");

//     }else if (req =="delete"){
//         let idx = prompt("please enter the  task index");
//         todo.splice(idx, 1);
//         console.log("task deleted");

//     }else{
//         console.log("wrong request");
//     }

//     req = prompt("please enter your request");

// }

// console.log(req);















// JS  Object Literals : Used to store keyed collections & complex entities.


let student = {
    name: "Ayush",
    age: 18,
    marks:100
};
console.log(typeof student)

// Note  Obejct: Order dosen't matter but Array: dosen't matter order

// Thread/ Twitter Post
// Create an object literal for the  properties of thread/ twitter post which includes-

let post = {
    username: "@ayushrajput",
    content: "This is my # Firstpost",
    likes: 234
}


// How to get value in Object

console.log(post["content"])
console.log(post.content)
console.log()

let prop = "repost";


const obj = {
    1:"a",
    2: "b",
    null: "c",
    undifined: "e"

}

console.log(obj[1]);
console.log(obj[2]);
console.log(obj[null]);
console.log(obj[1]);
// console.log(obj[undifined]);


// Add/Update Value

const student1= {
    name: " Ayush Rajput",
    age : 100,
    marks:100,
    city: "Delhi"

}
// Change the city to "Mumbai"
console.log(student.city = "Mumbai");
console.log(student) 
console.log(student.city = "Mumbai");

// Add a new property, gender: "Mail"
console.log(student.gender = "Male");
console.log(student)

//Change  the Maks = "A"
console.log(student.marks= "A");
console.log(student)


console.log(student1.city= "Mumbai");
console.log(student) 
console.log(student1.city= "NaglaSimra");

// Add a new property, gender: "Mail"
console.log(student.gender = "Male");
console.log(student)

//Change  the Maks = "A"
console.log(student.marks= "A");
console.log(student)



//Object of Objects
// Storing information of multiple students
const classInfo = {
    Ayush : {
         grade: "A+",
         city: "Delhi"
    },
    Piyush : {
        grade: "B+",
        city: "UP"
    },
    karan : {
        grade: "AB+",
        city: "Pune"
    }
}

console.log(classInfo.Ayush.city);
console.log(classInfo.Ayush.grade);


// Array of objects

const classInfo1= [
     {  
        name: "Aysuh",
         grade: "A+",
         city: "Delhi"
    },
     {
        name: "Piyush",
        grade: "B+",
        city: "UP"
    },
    {
        name: "Karna",
        grade: "AB+",
        city: "Pune"
    }
];
console.log(classInfo1);
console.log(classInfo1[1].name);
console.log(classInfo1);
console.log(classInfo1[1].city);
console.log(classInfo1);
console.log(classInfo1[1].grade = "B++");
console.log(classInfo1);

//Math Module : this  module build in module in Java Script.
//Example :
let num7= 0.55;

let num8= 0.56;
let num9=-0.75;
console.log(Math.PI);
console.log(Math.E);
console.log(Math.random());
console.log(Math.round(num8));

let step1 = Math.random();
console.log(step1);
let step2 = 10 * step1;
console.log(step2);
let step3 = Math.floor(step2);
console.log(step3);

let ran = Math.floor( Math.random() * 10);
console.log(ran);
let ran1= Math.floor( Math.random() * 10);
console.log(ran1);
let ran2= Math.floor( Math.random() * 10);
console.log(ran2);
let ran3= Math.floor( Math.random() * 10);
console.log(ran3);
let ran4= Math.floor( Math.random() * 10);
console.log(ran4);
let ran5= Math.floor( Math.random() * 10);
console.log(ran5);
let ran6= Math.floor( Math.random() * 10);

console.log(Math.floor( Math.random() * 10));

console.log(Math.floor( Math.random() * 10));
console.log(Math.floor( Math.random() * 10));
console.log(Math.floor( Math.random() * 10));
console.log(Math.floor( Math.random() * 10));

console.log(Math.floor( Math.random() * 10) + 1);

// Ques. Genrate a randome number between 1 and 100.
console.log(Math.floor(Math.random() *100) +1);

//Ques. Genrate a randome number between 1 and 5.
console.log(Math.floor(Math.random() * 5) +1);


//Guessing Game : User enters a max number & then tries to gues a randome genrated number between 1 to max.

const max = prompt("Enter  the max number: ");
console.log (max);

const random = Math.floor(Math.random() * max) + 1;
let guess = prompt("guess the number ");

while(true){
    if(guess == "quit") {
        console.log(" user quit");
        break;
    };

    if(guess == random) {
        console.log("you are Right ! congrats!!");
        break;
    } else if (guess < random) {
        guess = prompt("your guess was too small. please try again");

    } else {
        guess = prompt("your guess was too big. please try again");
    };
    
    
}




































  






