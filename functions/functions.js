// function print(){
//     console.log("hello i am function");
// }
// print()


// function print1(name){
//     console.log("hello i am ", name);   
// }
// print1("aruna")

// // parameter and argument


// // types of function
// // 1. named function
// // 2. anonymus function
// // 3. arrow function
// // 4. hof function
// // 5. callback function


// // named function
// function add(a,b){                  // parameter-----> a,b
//     console.log("adding function");                 //it will execute
//     return a+b
//     console.log("adding function");                 //it will not execute, after return if v write anything then it will not be exectuted.

// }
// let result= add(10,20);                          // arguments---> 10,20
// console.log(result);


// // anonymous function
// let output=function (){
//     console.log("hello");
// }
// output()

// // storing a function in a variable is called as function expression
// // arrow function(fat arrow function)-----> shorter way to write the functions
// let add1=(a)=>{
//     return a+100
// }
// console.log(add1(20));

// // features of arrow function
// // 1. if we have only 1 statement inside the function then there is no need to use curly braces and return keyword.
// // 2. if we have only 1 parameter inside the function_name then we can use a underscore(_) instead of passing the parameter.

// let add2=_=> 20+100
// console.log(add2(20));


// // find the given number is even or odd using arrow function.
// let even=_=> 25 % 2==0 ? "even":"odd";
// console.log(even(20));



// // find greatest of 3 number using arrow function
// let a=10;
// let b=20;
// let c=30;
// let great=(a,b,c)=> (a>b & a>c) ? a:(b>c) ? b:c ;
// console.log(great(10,20,30));


// find factorial of number using arrow function
// let a=5;
// let ans=1;
// let fact=(a)=>{ 
//     for(let i=2; i<=a;i++){
//         a*=i;
//     }
//     return ans;
// }
// console.log(fact(a));


// find greatest of 6 using arrow function
// find square of a number using arrow function
// 
