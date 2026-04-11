//Function -> 2 Numbers, sum

function sum(x,y){
    //local variables -> scope
    s=x+y;
    console.log("before return");
    return s;
}

let val=sum(3,4);
console.log(val);