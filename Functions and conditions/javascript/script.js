//alert("your JS file is connected!!");
function myFirst() {
    console.log("Hello");
}
myFirst();

// Define a function called mySecond that takes a parameter and prints the parameter onconsole
function mySecond(a,b){
    console.log(a + b);
}
mySecond(45,"16");
console.log(mySecond(12,4));

// Define a function called myThird that takes a parameter and prints the parameter on the
//console. But, it uses mySecond function to print the parameter on the console
  
function myThird(a,b){
    mySecond(a,b);
}
myThird(20,30);

// function sendEmail(message) {
//     console.log("Sending email:", message);
// }
// sendEmail("Hello, this is a test email.");
// function welcomeUser(name) {
//     sendEmail("Welcome " + name);
// }
// welcomeUser("John Doe");
// function resetPassword(name) {
//     sendEmail("Password reset for " + name);
// }
// resetPassword("John Doe");

// Question 4
// ● Write a function named myFourth that takes an array as a parameter and prints only the first
// value of the array on the console

function myFourth(arr){
    console.log(arr[0]);
}
myFourth(["abebe","bule","chaltu","chala"]);

// Question 5
// ● Write a function named myFifth that takes an array with two numbers in it as a parameter and
// prints the sum of the two numbers on console
function myFifth(arr){
    console.log(arr[0] + arr[1]);
}
myFifth([10,20,30,40]);
// // Write a function that takes an integer minutes and converts it to seconds.

// Examples
// convert(5) ➞ 300

// convert(3) ➞ 180

// convert(2) ➞ 120
// Notes
// Don't forget to return the result.
// If you get stuck on a challenge, find help in the Resources tab.
// If you're really stuck, unlock solutions in the Solutions tab.
function convert(minutes) {
    if (typeof minutes !== "number") {
        return "Please enter a number value";
    }
    else if (minutes < 0) {
        return "Please provide only positive numbers";
    }
    if (minutes % 1 !== 0) {
        return "Please provide only integer numbers";

    }
    return minutes * 60;
}

console.log(convert(10));
console.log(convert("5"));
console.log(convert(-5));

// Create a function that takes a number as an argument, increments the number by +1 and returns the result.

// Examples
// addition(0) ➞ 1

// addition(9) ➞ 10

// addition(-3) ➞ -2
// Notes 
// Don't forget to return the result.
// If you get stuck on a challenge, find help in the Resources tab.
// If you're really stuck, unlock solutions in the Solutions tab.
function incriment(num){
    if (typeof num !== "number"){
        return "Please enter a number value";
    }
    return ++num;
}
// console.log(incriment(58));
// console.log(incriment("5"));

// Write a function that takes the base and height of a triangle and return its area.

// Examples
// triArea(3, 2) ➞ 3

// triArea(7, 4) ➞ 14

// triArea(10, 10) ➞ 50
// Notes
// The area of a triangle is: (base * height) / 2
// Don't forget to return the result.
function areaCalculator(base,height){
    if (typeof base !== "number" || typeof height !== "number") {
        return "Please enter a number value";
    }
    return (base*height)/2 ;
}
console.log(areaCalculator(5,10));
console.log(areaCalculator("5",10));

// Question 9
// ● Create a function that returns the total number of legs of all the animals. In this challenge, a
// farmer is asking you to tell him how many legs can be counted among all his animals. The
// farmer breeds three species (chickens = 2 legs, cows =, 4 legs, pigs = 4 legs). Remember: the
// farmer wants to know the total number of legs and not the total number of animal
function totalLegs(chickens, cows, pigs){
    if (typeof chickens !== "number" || typeof cows !== "number" || typeof pigs !== "number") {
        return "Please enter a number value";
    }
    a=chickens*2;
    b=cows*4;
    c=pigs*4;
    return a+b+c;
}
console.log(totalLegs(5, 3, 2));
console.log(totalLegs("5", 3, 2));

// Question 10 (not from edabit.com)
// ● Create a function that takes an array containing only TWO numbers as a parameter and returns
// a value that is 3 times the first element of the array.
function threeTimes(arr){
    if (arr.length !== 2) {
        return "Please provide an array with exactly two numbers";
    }
    if (typeof arr[0] !== "number" || typeof arr[1] !== "number") {
        return "Please enter a number value";
    }
    return arr[0] * 3;
}
console.log(threeTimes([5, 10]));
console.log(threeTimes([2, 4]));
console.log(threeTimes([7, 14]));
//Questions on Conditional statements and - practice exercise
//Create a function that returns true when num1 is equal to num2; otherwise return false.
function isEqual(num1, num2) {
    if (typeof num1 !== "number" || typeof num2 !== "number") {
        return "Please enter a number value";
    }
    return num1 === num2;
}
console.log(isEqual(5, 5)); 
console.log(isEqual(5, 10));
// Create a function that takes an integer and returns true if it's divisible by 100, otherwise
// return false
function isDivisible(num) {
    if (typeof num !== "number") {
        return "Please enter a number value";
    }
    return num % 100 === 0;
}
console.log(isDivisible(200)); 
console.log(isDivisible(250)); 
// Create a function that takes a number as an argument and returns "even" for even numbers
//and "odd" for odd numbers
function evenOrOdd(num) {
    if (typeof num !== "number") {
        return "Please enter a number value";
    }
    if (num % 2 === 0) {
        return "even";
    } else {
        return "odd";
    }
}
console.log(evenOrOdd(4));
console.log(evenOrOdd(7));
//  Create a function that returns
// ○ “Invalid score” if score is above 100 or score is a negative number
// ○ “Grade A” when score is between 90 and 100 (both 90 and 100 included)
// ○ “Grade B” when score is between 80 and 89 (both 80 and 89 included)
// ○ “Grade C” for any score below 79
function gradeCalculator(score) {
    if (typeof score !== "number") {
        return "Please enter a number value";
    }
    if (score < 0 || score > 100) {
        return "Invalid score";
    }
    if (score >= 90) {
        return "Grade A";
    }
    if (score >= 80) {
        return "Grade B";
    }
    else {
    return "Grade C";
    }
}
console.log(gradeCalculator(95)); 
console.log(gradeCalculator(85)); 
console.log(gradeCalculator(75));
console.log(gradeCalculator(105));
console.log(gradeCalculator(-5));