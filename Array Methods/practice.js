// const arr = [12, "Hello", 34, {name:"Dip"},["Javascript"]];

// console.log(arr); //[ 12, 'Hello', 34, { name: 'Dip' }, [ 'Javascript' ] ]
// console.log(arr.length); //5


// Index in array 

// const arr = [12, "Hello", 34, {name:"Dip"},["Javascript"]];

// console.log(arr[3].name);  //Dip


// at() method in js 

// const data = ["a","b","c","d","e"];

// console.log(data[0]); //a
// console.log(data.at(-3)) //c


// push () methods 

// const data = ["a","b","c","d","e"];

// let length = data.push("f",9,8,7,{name:"Dip"},["b"]);

// console.log(data);  //[ 'a', 'b', 'c', 'd', 'e', 'f', 9, 8, 7, { name: 'Dip' }, [ 'b' ] ]
// console.log(length);  //11

// push method use to add element at the end of the array 
// it return the new length of the array after adding the element


//pop() method in js

// const data = ["a","b","c","d","e"];

// let popedval=data.pop();
// data.pop();

// console.log(data);  //[ 'a', 'b', 'c', 'd' ]
// console.log(popedval);  //e

// remove last element from the array
// changes the originsll array
// return the removed value from the array


//shift () method in js

// const data = ["a","b","c","d","e"];

// // data.shift();
// let shiftval=data.shift();

// console.log(shiftval);  //[ 'b', 'c', 'd', 'e' ]

// remove first element from the array
// changes the original array
// return the removed value from the array 


//Unshift() method in js

// const data = ["a","b","c"];

// let unshiftVal = data.unshift("abc","xyz");

// console.log(unshiftVal);  //[ 'abc', 'xyz', 'a', 'b', 'c' ]  // return length of the array is 5 

// add new element at the start or begining of the array
// changes the original raray 
// return the unshift value or length from the array 

// includes() method 

// const Animal = ["Dog", "Cat", "Lion", "Pig"];

// let abc =Animal.includes("Dog"); // true

// console.log(abc);

// if the passed value exist then return true
// if the passed value doesn't exist then return false 
// it is case sesnsitive 

// indexOff() method in js

// const Animal = ["Dog", "Cat", "Lion", "Pig"];

// console.log(Animal.indexOf("Lion",-2))

// if the passed value exist then return index of the value
// if the passed value doesn't exist then return -1
// it is case sensitive

//lastindexOf

// const Animal = ["Dog", "Cat", "Lion", "Pig","Dog"];
// console.log(Animal.lastIndexOf("Dog")); // 4

// if the passed value exist then return last index of the value
// if the passed value doesn't exist then return -1
// stsrt left to right 
// it is cse sensitive 

// toString() method in js

// const Animal = ["Dog", "Cat", "Lion", "Pig","Dog"];

// const arrToStr = Animal.toString();

// console.log(arrToStr); 

// convert array to string 
// can't modify the origianl array 
// return the string of the array
// it is case sensitive
// it is not use for object and array of object\

// join () array method in js 

// const animal = ["Dog", "Cat", "Lion", "Pig","Dog"];

// const arrWithJoin = animal.join(" * ");

// console.log(arrWithJoin);

// in js join() method is used to join all the elements of an array into a string
// it is case sensitive 
// it can't modify the original array 
// return the string of the array


// fill () array method in js 

// flat () array method in js 

// const arr =[1,2,3,4,[5,8,[4,5,6],7],9,10];

// const flatArr = arr.flat(2);
// console.log(flatArr);  // [ 1, 2, 3, 4, 5, 8, 4, 5, 6, 7, 9, 10 ]


// it use to merge separate array into single array 
// it is case sensitive
// it can't modify the origianl array
// default value is 1

// concat method 

// const arr1 = [1, 2, 3];
// const arr2 = [4,5,6];

// const newArr = arr1.concat(arr2).concat([7,8,9]);
// console.log("newArr:", newArr);

// reverse method 

// const arr = [1, 2, 3, 4, 5];

// const revArr= arr.reverse();

// console.log(revArr);

// changes the original array
// return the reversed array    