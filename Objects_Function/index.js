// const Person = {
//     fname : "Shivam Pandey ",
//     Lname : "Pandey" ,
//     Contact : 12783687213,
//     getname : () => {
//         console.log("Shivam");
        
//     }
// }
// console.log(Person.fname);
// console.log(Person.getname());

// function Person(fname , lname, contact){
//     this.fname = fname
//     this.lname = lname;
//     this.contact =contact;

//     this.getName = function(){
//         console.log(this.fname , this.lname);
        
//     }

// }

class Person{
    constructor(fname, Lname, contact){
        this.fname =fname
        this.Lname = Lname
        this.contact = contact
    }
    getContact(){
        console.log(this.contact);
        
    }
    getName(){
        console.log(this.fname,this.Lname);
        
    }
}
const person1 = new Person("Shivam" ,"Pandey " , "98326498");
const p2= new Person("joe" ,"doen","76132567")
person1.getName();
