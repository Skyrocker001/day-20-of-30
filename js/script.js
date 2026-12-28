
console.log("Hello, Javascript!");

/*the const is used when the variable should not to be 
reasigned while let is used when variables may need to be reasigned like age*/
const name="Daniel Osinachi";

let age=27;

const country="Nigeria";

const height=187;

const isLearningJavascript=true;

let num1=18;
let num2=9;

// the console.log() display the informations on the browser's developer console
console.log(name);
console.log(age);
console.log(country);
console.log(height);
console.log(isLearningJavascript);

// typeof helps to Check data types
console.log(typeof name);
console.log(typeof age);
console.log(typeof country);
console.log(typeof height);
console.log(typeof isLearningJavascript);

//template literals: used to combine texts and variables
console.log(`My name is ${name}. I am ${age}. I am from ${country}`);

//Arithmetics
console.log(num1+num2);
console.log(num1-num2);
console.log(num1*num2);
console.log(num1/num2);
console.log(num1%num2);