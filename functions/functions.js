// function print(){
//     console.log("hello i am function");
// }
// print()


// function print1(name){
//     console.log("hello i am ", name);   
// }
// print1("aruna")

// parameter and argument


// types of function
// 1. named function
// 2. anonymus function
// 3. arrow function
// 4. hof function
// 5. callback function


// named function
// function add(a,b){                  // parameter-----> a,b
//     console.log("adding function");                 //it will execute
//     return a+b
//     console.log("adding function");                 //it will not execute, after return if v write anything then it will not be exectuted.

// }
// let result= add(10,20);                          // arguments---> 10,20
// console.log(result);


// anonymous function
// let output=function (){
//     console.log("hello");
// }
// output()

// storing a function in a variable is called as function expression
// arrow function(fat arrow function)-----> shorter way to write the functions
// let add1=(a)=>{
//     return a+100
// }
// console.log(add1(20));

// features of arrow function
// 1. if we have only 1 statement inside the function then there is no need to use curly braces and return keyword.
// 2. if we have only 1 parameter inside the function_name then we can use a underscore(_) instead of passing the parameter.

// let add2=_=> 20+100
// console.log(add2(20));


// find the given number is even or odd using arrow function.
// let even=_=> 25 % 2==0 ? "even":"odd";
// console.log(even(20));



// find greatest of 3 number using arrow function
// let a=10;
// let b=20;
// let c=30;
// let great=(a,b,c)=> (a>b & a>c) ? a:(b>c) ? b:c ;
// console.log(great(10,20,30));


// find factorial of number using arrow function
// let p=5;
// let ans=1;
// let fact=(p)=>{ 
//     for(let i=2; i<=a;i++){
//         p*=i;
//     }
//     return ans;
// }
// console.log(fact(p));


// find greatest of 6 using arrow function
// let result=(l,m,n,o,p,q)=> (l>m & l>n & l>o & l>p & l>q) ? l:(m>n & m>o & m>p & m>q) ? m: ( n>o & n>p & n>q) ? n: (o>p & o>q) ? o: (p>q) ? p: q;
// console.log(result(10,100,30,40,80,60)); 


// find square of a number using arrow function
// let square=(s)=> console.log(s**2);
// square(15);



// callback function-----> a function which is passed as an argument to another function is know as callback function
// function print(name, fun){
//     console.log(name);
//     fun();
// }
// function greet(){
//     console.log("welcome to the party👋");
// }
// print("aruna", greet)


// create a calculator 
// function calci(num1, num2, task,task1,task2,task3,task4){
//     task(num1,num2);
//     task1(num1,num2);
//     task2(num1,num2);
//     task3(num1,num2);
//     task4(num1,num2);
// }
// function add(a,b){
//     console.log(a+b);
// }
// function sub(a,b){
//     console.log(a-b);
// }
// function mul(a,b){
//     console.log(a*b);
// }
// function div(a,b){
//     console.log(a/b);
// }
// function pow(a,b){
//     console.log(a**b);
// }
// calci(30,20,add,sub,mul,div,pow);


// higher order function-----> a function which is accepts another function  as an parameter to is know as higher order function.
// function main(callback){
//     console.log(" i am main ");
//     callback()
// }
// function print(){
//     console.log("i am callback");
// }
// main(print)

// orrrrr

// function main(callback){
//     console.log("i am main");
//     callback()
// }
// main(function print(){
//     console.log("i am callback function");
// })

// cafe order mechanism
function order(name,nonveg,takeaway){
    console.log("welcome to dhaba",name);
    // nonveg(takeaway)
    nonveg(takeaway)
}
function nonveg(task){
    console.log("........");
    console.log("your order is getting ready🍗");
    console.log("........");
    console.log("your order is ready, enjoy🍴");
    task()
}
function veg(){
    console.log("........");
    console.log("your order is getting ready🫛 🥕🍠");
    console.log("........");
    console.log("your order is ready, enjoy😋");
}
function takeaway(){
    console.log("your order is ready to take away🚗👉");
    
}
order("Aruna",nonveg,takeaway)

// usecase of hof and callback function
// it can be asynchronously 