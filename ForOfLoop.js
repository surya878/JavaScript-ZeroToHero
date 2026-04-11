//for-of loop

let str="JavaScript";

let size=0;

for(let i of str){ //iterator - > characters
    console.log("val=", i);
    size++;
}

console.log("String size", size);