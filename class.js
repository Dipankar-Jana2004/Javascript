// destructuring      //jay structure dewa tgakbe take 1 ta alada variable ermodhe store kore print korte parbo
// const arr=[55,65,42,12];
// const [a,b]=arr;
// console.log(a,b);


// const student={name:"khuku", age:20};    //array destucturing
// const {name,age}=student;
// console.log(name,age);



// const num=[1,2,3];
// const newNum=[...num,5,6];  //spread operator 
// console.log(newNum);

//calback function 

// function myName(name,calback){
//     console.log("Hello "+name);
//     calback();
    
// }
// function greet(){
//     console.log("how are you?");   
// }
// myName(`dip`,greet);



// setTimeout(() => {
//     console.log("I love coding");
    
// }, 5000);



// let friends=["gopal","tuhin","avi","subha"];

// friends.forEach((name, index)=>{
//     setTimeout(()=>{
//         console.log(name);
        
//     },(index +1)*2000);
// });

//normal function
//arrow function
//destucturing
//spread function 
//ES6 features 
// practices 


// JavaScript OOPS 


// this keyword 
// const obj={
//     name:"Dipankar",
//     display(){
//         const arrow=()=>{
//             console.log(this.name);
            
//         }
//         arrow();
//     }
   
// }
// obj.display();


// class Mobile {
//   constructor(brand, series) {
//     this.brand = brand;
//     this.series = series;
//   }

//   display() {
//     console.log("Brand:", this.brand);
//     console.log("Series:", this.series);
//   }
// }

// const s1 = new Mobile("Samsung", "Galaxy Z2 Pro");
// const s2 = new Mobile("Vivo", "T4 Pro");
// const s3 = new Mobile("Realme", "8s 5G");

// s1.display();
// s2.display();
// s3.display();


// Wap to create a blank class 


// class Bank{
//   constructor(balance) {
//     this.balance = balance;   
//   }

//   withdraw(amount) {
//     if (this.balance >= amount) {
//       this.balance = this.balance - amount;
//       console.log("Withdraw successful");
//       console.log("Remaining Balance:", this.balance);
//     } else {
//       console.log("Low balance:",this.balance);
//     }
//   }
// }

// const w1 = new Bank(100000);
// w1.withdraw(90000);   
// w1.withdraw(40000);



// class ElectricBill {
//   constructor(unit) {
//     this.unit = unit;
//   }

//   calculate() {
//     let bill;
//     if (this.unit < 100) {
//       bill = this.unit * 5;
//     } else {
//       bill = (100*5)+(this.unit-100) * 10;
//     }

//     console.log("Units Consumed:", this.unit);
//     console.log("Total Bill:", bill);
//   }
// }

// const m1 = new ElectricBill(99);   
// const m2 = new ElectricBill(187);  

// m1.calculate();
// m2.calculate();


// WAP using class to check a number divisable by 5 or not 

// class Check {
//   constructor(num) {
//     this.num = num;
//   }

//   display() {
//     if (this.num % 5 === 0) {
//       console.log(`${this.num} is divisible by 5`);
//     } else {
//       console.log(`${this.num} is not divisible by 5`);
//     }
//   }
// }

// const n1 = new Check(60);
// const n2 = new Check(9);

// n1.display();
// n2.display();






// Create a parent class , create a child class even number that checks the number is even or odd using super keyword 
// Parent class
// class Check {
//   constructor(num) {
//     this.num = num;
//   }
// }

// class Armstrong extends Check {
//   constructor(num) {
//     super(num); 
//   }

//   check() {
//     let temp = this.num;
//     let digits = this.num.toString().length;
//     let sum = 0;

//     while (temp > 0) {
//       let rem = temp % 10;
//       sum += rem ** digits;
//       temp = Math.floor(temp / 10);
//     }

//     if (sum === this.num) {
//       console.log(`${this.num} is an Armstrong number`);
//     } else {
//       console.log(`${this.num} is NOT an Armstrong number`);
//     }
//   }
// }

// let n1 = new Armstrong(153);
// let n2 = new Armstrong(123);

// n1.check();
// n2.check();

// Inheritence Questions
// create a person class with property name . create a class student this inherits from person and add a property rollNo
// create a method to display both name and roll no

// class Person {
//   constructor(name) {
//     this.name = name;
//   }
// }
// class Student extends Person {
//   constructor(name, rollNo) {
//     super(name);          
//     this.rollNo = rollNo; 
//   }

//   display() {
//     console.log("Name:", this.name);
//     console.log("Roll No:", this.rollNo);
//   }
// }

// let n1 = new Student("hare krishna", 2);
// let n2 = new Student("krish", 1);
// n1.display();
// n2.display();

// create a class vehicle with a property brand, create a class car with inherit vehicle from and adds model 
// use constructor to set the value 

// class Vehicle {
//   constructor(brand) {
//     this.brand = brand;
//   }
// }
// class Car extends Vehicle {
//   constructor(brand, model) {
//     super(brand);   
//     this.model = model;
//   }

//   display() {
//     console.log("Brand is:", this.brand);
//     console.log("Model is:", this.model);
//   }
// }
// let s1 = new Car("Honda", "SP125");
// s1.display();



// Encapsulation

// Q1:create a class student with private properrty name and mark
//create a getter and setter method to access and update the mark

// Create a class employe with a private salary create a method to increase by a given amount and another method to display salary 

class Employee {
  #salary;

  constructor(salary) {
    this.#salary = salary;
  }
  get salary() {
    return this.#salary;
  }
  set increase(amount) {
    if (amount > 0) {
      this.#salary += amount;
    } else {
      console.log("Invalid Amount");
    }
  }

  showSalary() {
    console.log(`Salary is : ${this.#salary}`);
  }
}
let e = new Employee(20000);
e.showSalary();
e.increase = 5000;
console.log(`Updated Salary is : ${e.salary}`);
