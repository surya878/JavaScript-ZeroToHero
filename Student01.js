const Student01={

    fullName : "Rahul",
    age : 24,
    cgpa : 9.9,
    isPass : true
};

console.log(Student01);
console.log(Student01.fullName);
console.log(Student01["isPass"]);

Student01.age=Student01.age+1;
console.log(Student01.age);

//or

Student01["age"]= Student01["age"]+1;
console.log(Student01.age);
//or
console.log(Student01["age"]);


Student01["fullName"]= "Rahul Shan";
console.log(Student01["fullName"]);
//or
console.log(Student01.fullName);