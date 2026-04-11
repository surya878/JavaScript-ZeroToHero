//Comparison Operators
let a=2;
let b=5;
let c=2;

console.log("a==b", a==b); //false
console.log("a!=b", a!=b); //true
console.log("a==c", a==c); //true
console.log("b==b", b==b); //true
console.log("b!=b", b!=b); //false
console.log("c==b", c==b); //false
console.log("a!=c", a!=c); //false

//Strict operator
let m=10; //number
let n="10"; // string -> number

console.log("m==n",m==n); //true
console.log("m!=n",m!=n); //false

//strict operator or triple operator
console.log("m===n",m===n); //false
console.log("m!==n",m!==n); //true