//By using below operators
//Logical AND (&&)
//Logical OR (||)
//Logical NOT (!)

let a=3; let b=4; let c=3;

let cond01=a>b; //false
let cond02=b>3 //true
//Using Logical (&&)
console.log(cond01 && cond02); //false
console.log(a==b && b>c); // False
console.log(a>b && b==c || a>c && a==c); // false


//using Logical OR (||)
console.log(cond01 || cond02);// true
console.log(a==b && b>c); // false


//Using Logical Not (!)
console.log(!(a==3));// false
console.log(!(a==4));// true 