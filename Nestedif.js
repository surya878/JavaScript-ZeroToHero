//Checks conditions top to bottom
let age=20;
let hasId=false;

if(age >=18){
    if(hasId){
        console.log("Allowed entry");
    } else{
        console.log("Id required");
    }
}