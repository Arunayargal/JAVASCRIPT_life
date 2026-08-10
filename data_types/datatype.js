/*number*/
let num=100;
console.log(num);
console.log(typeof num)

/* string*/
let name='aruna';
console.log(name);
console.log(typeof name);

/*boolean*/
let val=true;
console.log(val);
console.log(typeof val);

/*null*/
let data=null
console.log(data);
console.log(typeof data);

/*undefined*/
let Name; 
console.log(Name);
console.log(typeof Name);

/*BigInt*/
let data1=BigInt(15545654645)
console.log(data1);
console.log(typeof data1);

/*symbol*/
let pic=Symbol('hiiii ✅✅');
console.log(pic);
console.log(typeof pic);

let da1=Symbol('hello')
let da2=Symbol('hello')
console.log(da1==da2);


/* ternary operator*/           //syntax----->  variablename=(condition)? value1: value2;
let age= 25;
let output= age>=18 ? "can drive🚗 " : "can't drive";
console.log(output);

let a=10;
let b=50;
let c=30;
let out= a>b  ? "a is greater than b": "a is not greater than b";
let out1= b>c ? "b is greater than c": "b is not greater than c";
let out2= c>a && c>b ? "c is greater than a&b": "c is not greater";
console.log(out);
console.log(out1);
console.log(out2);


