let marks = [90,39,38,48,99,83];
console.log(marks);
console.log(marks.length);
console.log(marks[0]);
console.log(marks[3]);
console.log(marks[5]);
//console.log(marks[10]); //undifined
//console.log(marks.[1]);

console.log("=================");
for(let i=0;i<marks.length;i++){
    console.log(marks[i]);
}
console.log("=================");
//or
//by using for of

for(let nn of marks){
    console.log(nn);
}

//print name in upper case
console.log("=================");

let name01=["shsh","sjshs","sss","sysee"];
for(let ss of name01){
    console.log(ss.toUpperCase);
}