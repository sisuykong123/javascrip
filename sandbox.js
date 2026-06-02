// alert("hello, world");
// let something = prompt("What is your name?");

console.log(1);
console.log(4);

let age = 25;
let year = 2019;

console.log(age, year);

age = 30;

console.log(age);

const points = 100;
console.log(points);

var score = 75;
console.log(score);

// strings
console.log("hello, world");

/* let email = 'oh.1234.kong@gmail.com';
console.log(email); */

// string concatenation
let firstName = "Soa";
let lastName = "Sisuykong";

let fullName = firstName + " " + lastName;
console.log(fullName);

// getting characters
console.log(fullName[2]);

// string length
console.log(fullName.length);

// string methods
console.log(fullName.toUpperCase());
/* let result = fullName.toLowerCase();
console.log(result);
console.log(result, fullName);

let index = email.indexOf('@');
console.log(index); */

// commont string methods

let email = "oh.1234.kong@gmail.com";

// let result = email.lastIndexOf('n');

/* let result = email.slice(2,5);

let result = email.substr(4,10);

let result = email.replace('m', 'w');

let result = email.replace('n','w');

console.log(result); */

let radius = 10;
const pi = 3.14;

// console.log(radius, pi);

// math operators +, -, *, /, **, %

//console.log(10 / 2);
//let result = radius % 3;
// let result = pi * radius**2;

// order of operation - B I D M A S

// let result = 5 * (10-3)**2;

// console.log(result);

/* let likes = 10;

//likes = likes + 1;
//likes++;
//likes--

//likes += 10;
//likes -=5
//likes *= 2;
//likes /= 2;


//console.log(likes);

//NaN - not a number

// console.log(5 / 'hello');
// console.log(5 * 'hello');

let result = 'the blog has ' + likes + ' likes';
console.log(result); */

// template strings
const title = "Best reads of 2019";
const author = "Mario";
const likes = 30;

// concatenation way
// let result = 'The blog called ' + title + ' by ' + author + ' has ' + likes + ' likes';
// console.log(result);

//template string way
// let result = `The blog called ${title} by ${author} has ${likes} likes`;
// console.log(result);

// creating html templates
let html = `
<h2>${title}</h2>
<p>By ${author}</p>
<span>This blog has ${likes}</span>
`;

console.log(html);

let ninjas = ["somoun", "kimsur", "menghong"];

// ninjas[1] = 'suykong';
// console.log(ninjas[1]);

// let ages = [20,25,30,35];
// console.log(ages[2]);

// let random = ['sokheng', 'nisai', 30, 20];
// console.log(random);

// console.log(ninjas.length);

// array methods

//let result = ninjas.join('-');
//let result = ninjas.indexOf('kimsur');
//let result = ninjas.concat(['somoun', 'kimsur']);
// let result = ninjas.push('suykong');
// result = ninjas.pop();

// console.log(result);

let old = null;

console.log(old, old + 3, `the old is ${old}`);

// booleans & comparisons
console.log(true, false, "true", "false");

// methods can return booleans
let names = ["killy", "james", ["maki"]];
// let result = names.includes('browser');

// let result = email.includes('!');
//console.log(result);

// comparison operators
let olds = 25;

console.log(olds == 25);
console.log(olds == 30);
console.log(olds != 30);
console.log(olds > 20);
console.log(olds < 20);
console.log(olds <= 25);
console.log(olds >= 25);

let name = "lukas";

console.log(name == "lukas");
console.log(name == "Lukas");
console.log(name > "clyn");
console.log(name > "Lukas");
console.log(name > "Crysde");

// loose comparison (different types can still be equal)

console.log(olds == 25);
console.log(olds == "25");
console.log(olds != 25);
console.log(olds != "25");

// strict comparison (different types cannot be equal)

console.log(olds === 25);
console.log(olds === "25");
console.log(olds !== 25);
console.log(olds !== "25");

// type conversion
let cost = "100";

cost = Number(cost);
console.log(cost + 1);
console.log(typeof cost);

// let result = Number('hello');
// let result = String(50);
// let result = Boolean(0);
let result = Boolean("");

console.log(result, typeof result);

// for loops

for (let i = 0; i < 5; i++) {
  console.log("in loop:", i);
}

console.log("loop finished");

const note = ["gofy", "lufy", "linchi"];

for (let i = 0; i < note.length; i++) {
  console.log(note[i]);
  let html = `<div>${note[i]}</div>`;
  console.log(html);
}

// while loops

let i = 3;

while (i < 5) {
  console.log("in loop: ", i);
  i++;
}

while (i < note.length) {
  console.log(note[i]);
  i++;
}

do {
  console.log("var of i is: ", i);
  i++;
} while (i < 5);

// if statements
const ages = 25;

if (ages > 20) {
  console.log("you are over 20 years old");
}

const browser = ["firefox", "brave", "chrome", "safari"];

if (browser.length > 3) {
  console.log("that's a lot of browser");
}

const password = "pass";

if (password.length >= 8) {
  console.log("that password is long enough!");
}

// console error
console.error("This is an error");
console.warn("This is a warning");

// var, let, const

console.log(2 + 6);

let today = new Date();
console.log("Today's date is " + today);

document.body.style.backgroundColor = "lightblue";
document.body.style.color = "blue";

function Tool() {
  document.getElementById("fight").innerHTML = "SuSu";
}

document.title = "Javascript";

const ant = [1,2,3];

console.log(ant);
