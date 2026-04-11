//for in loop

let student= {
    name : "surya",
    age  :28,
    cgpa : 9.0,
    isPass : true,
};

for(let key in student){
    console.log("key=",key, "value=", student[key])
}