const student={

    fullName:"Surya",
    age: 27,
    cgpa:8.5,
    isPass: true,
};
console.log(student["age"]);
console.log(student["fullName"]);
student["age"]=student["age"]+1;
console.log(student["age"]);

student["fullName"]="Surya Kanta";
console.log(student["fullName"]);
console.log("student");
console.log(student.age);
//console.log(student[age]);
console.log(student["age"]);