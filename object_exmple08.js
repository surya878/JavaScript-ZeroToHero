const student={
    name:"surya",
    age:"26",
    org:"hcl",
    interview:true,
    sal:80
};

console.log(student);

let student02={
    name:"surya",
    age:"26",
    org:"hcl",
    interview:true,
    sal:80
};
console.log(student02);

var student03={
    name:"surya",
    age:"26",
    org:"hcl",
    interview:true,
    sal:80
};
console.log(student03);

student03["age"]=student03["age"]+1;
console.log(student03["age"]);

student03["name"]="suryakanta";
console.log(student03["name"]);

console.log(student03)
// access paticular value

console.log(student.age);
console.log(student.name);
//or
console.log(student["name"]);
console.log(student["age"]);

