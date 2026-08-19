// map--> used to iterate over the array,,,,it does not modify the original array
//& map(value,index,originalarray)
// let array=[1,2,65,4,'aruna'];
// let newArray=array.map((value,index,array)=>{
    // console.log(Array);
//     console.log(value, index, array);
// })

// let newArray=array.map((value,index,array)=>{
//     return value+1
// })
// console.log("old array: " , array);
// console.log("new array: ",newArray);


// let newArray=array.map((value)=>{
//     return value+10
// })
// console.log(array);
// console.log(newArray);


// let arr=[10,2,20,30,40];
// let result=[];
// for (let i=0; i<arr.length; i++){
//     result.push(arr[i]*2)
// }
// console.log(result);

// //* using map
// let res=arr.map((value)=>value*2)
// console.log(res);

//~ return odd numbers by map
ar1=[1,2,4,5,8,3]
// let odd=ar.map((value)=>value%2==1)
// console.log(odd);

//~ this is using by for loop
let dummyarray=[]
for (let i=0; i < ar1.length; i++){
    
    dummyarray.push(ar1[i].toString())   
}
console.log(dummyarray);


//~ using map 
// console.log("using map: ", ar.map((item)=> item.toString()));


// let array1=['red','pink','yellow','green','white'];
// console.log("using map: ", array1.map((value)=> value.padStart( 5 , '**')));

// //~ using map
// let arr=[1,2,3,4,5,6,7,8,9,10];
// let newArray=arr.map((item)=> {
//     if (item>6){
//         return item
//     }
// })
// console.log(arr);
// console.log(newArray);


//~  filter-----> if the condition is true then only it will execute
// let result= arr.filter((item)=> item>6)
// console.log(result);



//! even and odd using filter
// let res= arr.filter((item)=> item%2==0 )
// let res1= arr.filter((item)=> item%2==1)
// console.log("even:", res);
// console.log("odd: ", res1 );

//^ get a even numbers from the array and square it
// let res=arr.filter((item)=> item%2==0).map((item)=> item*2);
// console.log(res);


// //* get sum of array
// let arr=[1,2,3,4,5,6,7,8,9,10];
// let sum=0;
// let res1=arr.map((items)=> sum += items);
// console.log(sum);

//~ using resduce
// let res1=arr.reduce((prev,current,index)=>{
//     console.log(prev);
//     console.log(current);
//     console.log("********",index);
//     return prev*current 
// },10)
// console.log(res1);

// let arr=[1,2,3,4,5,66,7,8,9,10];
// let res1=arr.reduce((prev,current,index)=>{
//     return prev+current 
// })
// console.log(res1);

//~find a max of an array
// let max=arr.reduce((prev,current)=>(current>prev)?current: prev);
// console.log(max);

//~find a min of an array
// let min=arr.reduce((prev,current)=>(current<prev)?current: prev);
// console.log(min);


//~find a product of an array
// let pro=arr.reduce((prev,current)=>(current*prev));
// console.log(pro);

//! 1. given a marks of a student in an array, find students who scored 60 or more than that, then add 5 bonus marks to each selected students.
let marks=[55,67,89,56,90,87,95,88];
let res=marks.filter((item)=> item>=60).map((item)=> item+5)
console.log(res);


//! 2. create a array of prices select a price greater than 500 and give each selected product 100 rs. discount, and find the total billing amount.
let prices=[400,500,4000,6500,7200,1400,3005,4856];
let res1= prices.filter((item)=>item>500).map((item)=> item-100).reduce((prev,current)=> {return prev+current} )
// console.log(prices.filter);
console.log(res1);