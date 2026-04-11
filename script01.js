/*
let buttom = document.getElementById("myId"); //h1
console.dir(buttom);

let headings=document.getElementsByClassName("myClass");
console.dir(headings);
console.log(headings);


let parahs=document.getElementsByTagName("p");
console.dir(parahs);
*/
let elements=document.querySelector("p"); //1st element
console.dir(elements);

let allEL=document.querySelectorAll("p"); //all element
console.dir(allEL);

//by using class
let element01=document.querySelector(".myClass"); //1st element
console.dir(element01);

let allEL01=document.querySelectorAll(".myClass"); //all element
console.dir(allEL01);

//by using ID
let element02=document.querySelector("#myId"); //1st element
console.dir(element02);
