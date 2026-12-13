// const p1 = {
//     fname : "Shivam",
//     lname : "Garg" ,
//     getFullName(){
//         return `${this.fname} , ${this.lname}`
//     }
// }

// // console.log(p1);
// // console.log(p1.getFullName());

// const p2 = Object.create(p1)
// console.log(p2.getFullName());

// // prototype 
// p2.__proto__.fname = "Hack"
// console.log(p1.fname);


// let fname = "shivam Pandey"

// console.log(fname.__proto__);



class Student {
    constructor(){

    }
    getName(){
        return "Hey Shivam"
    }
}

const p1 =  new Student();
console.log(p1.getName());


const p2 = {__proto__ : Student.prototype}
console.log(p2.getName());



