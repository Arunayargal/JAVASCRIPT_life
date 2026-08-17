// * Array
// &homogeneous
// let arr= [1,5,6,2,3,8]
// console.log(arr);
// console.log(typeof arr);


// &heterogenous
// let arr1=[1,5,"aruna","pinku",true, function(){console.log("hello array"); }]
// console.log(arr1);
// console.log(arr1.length);
// console.log(arr1[5]);

// *constructor way to create array
// let array= new Array(2,5,6,23,"aruna",4,5)          //~----> if we have multiple elements then it is considered as collection.
// console.log(array);

// let array1=new Array(5)             //~--> if we pass only 1 value in array then it will be considered as the length of the array
// console.log(array1);

// //! simple array with length and accessing the element from an array
// let arr2=[1,5,9,"pinky",45,true]
// console.log(arr2);
// console.log(arr2.length);
// console.log(arr2[3]);

//&truncate 
// let arr3=[1,5,9,"pinky",45,true]
// arr3.length =5
// console.log(arr3);
// arr3[0]="nikita"
// console.log(arr3);

// ~ array methods
// //! static method
// & 1. Array.from()                    
// & 2. Array.isArray()
// &3. Array.of()

// ^ examples

// & 1. Array.from()
// let data=Array.from("aruna")
// console.log(data);

// let data1=Array.from({
//     name: "iink",
//     age: 52,
// })
// console.log(data1);


// & 2. Array.isArray()
// let str="ankita";
// console.log(Array.isArray(str));

// let str1=["ankita"];
// console.log(Array.isArray(str1));

// &3. Array.of()
// let d=Array.of(2,5,6,2,"blue");         //~----> if we have multiple elements then it is considered as collection.
// console.log(d);

// let d1=Array.of(5)          //~--> if we pass only 1 value in array then it will not be considered as the length of the array instead of that it will considere it as an item
// console.log(d1);

// //! instance method
// *1. push----> add element/item to the last
// let arr4= ["aruna",5,6,8,6,"hieee"]
// arr4.push("byeee")
// console.log(arr4);


// *2.pop----> remove element/item from the last
// arr4.pop()
// console.log(arr4);


// *3.shift----> remove the 1st element/item 
// arr4.shift()
// console.log(arr4);

// *4.unshift----> add  the element/item at the first 
// arr4.unshift("hyyyye")
// console.log(arr4);

// *5.slice()
// let newArray= arr4.slice(2)
// let newArray= arr4.slice(2,4)
// let newArray= arr4.slice(-4)
// let newArray= arr4.slice(10,2)                  //~ if the s.i> e.i then it will give the o/p as empty string
// console.log(newArray);

// *6.splice()----> array.splice(s.i, deletecount,item1,item2....),,,,,,, it will modify the original array
// let ar1=[1,5,6,4,6,2,7];
// let deletedData=ar1.splice(2,3)
// console.log(deletedData);
// console.log(ar1);

// ^adding the items after deleting
// let deleteData=ar1.splice(2,3,"bluewhale","sky","bmw","red")
// console.log(deleteData);
// console.log(ar1);

// *7.concat()---> multiple values also we can give including numbers,,,,,it always return a new array
// let newwArray= ar1.concat(5,["pinky","ponky"])
// console.log(newwArray);
// console.log(ar1);

// *8.reverse()----> it does not return new array
// console.log(ar1.reverse());
// console.log(ar1);

// *9.join()---> converts array to string
// let ar1=[1,5,6,4,6,2,7,25];
// let newData=ar1.join()
// let newData=ar1.join("")
// let newData=ar1.join(" ")
// let newData=ar1.join("- -")
// console.log(newData);
// console.log(typeof newData);


// //*10. indexof()
// console.log(ar1.indexOf(2));
// console.log(ar1.indexOf(2,7));
// *11.lastindexof()
// console.log(ar1.lastIndexOf(6,1));
// console.log(ar1.lastIndexOf(6));

// //*12.includes()
// console.log(ar1.includes(25,2));

//*13. entries()----> it will give normal array to object,,,,it will give both keys and values
// console.log(ar1.entries());

// for (let i of ar1){
//     console.log(i);
// }

// for (let data of ar1.entries()){
//     console.log(data);
// }  

// *14. values()----> only give values
// for (let data of ar1.values()){
//     console.log(data); 
// }

// *15. keys()
// for (let data of ar1.keys()){
//     console.log(data); 
// }

// *16.  sort()
// let ar1=[1,5,6,4,2,7,9,3,45,25];
// let colors=['red','pink','blue','black','hotpink','megenta'];
// console.log(colors.sort());
// console.log(ar1.sort());


// ^ sort for numbers
// let ar1=[1,5,6,4,2,7,-9,3,45,-25];
// console.log(ar1.sort((a,b) => a-b));

// *17. find()----> only searches for 1st occurance
// console.log(ar1.find((num)=> num>2));


// ! assignment
//&1.  sort a num in descending order
let num=[1,5,6,4,9,14,12,3]
console.log(num.sort((a,b) => b-a));

//&2. find the largest num using sort
// console.log(num.sort((a,b)=> a-b));

//&3. reverse the string 
let num1=['aruna','ankita','aish','pinky']
console.log(num1.reverse());

//&4. convert a string into array
let num2='arunayargal'
console.log(num2.split());
console.log(typeof num2.split());


//&5. convert a array into string
console.log( num1.join());
console.log(typeof num1.join());

//&6. count the vowels in the string
let name='arunayargal';
let vowels=['a','e','i','o','u'];
console.log(name.split('').filter(ch => vowels.includes(ch)).length);

//&7. remove duplicates from the array
let n=[1,5,2,1,4,6,2,5];
