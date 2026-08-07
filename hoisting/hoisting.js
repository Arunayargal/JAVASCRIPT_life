// imp----> all 3 variable declaration are hoisted
//hoisting is the process of accessing the variable before the initializqation or declaration
//temporal dead zone(TDZ)-----> time period/zone between initialization and declaration 


console.log(Name);
//var Name='binku';           //o/p----> undefined
//let Name= 'aruna';             //o/p----> Reference error 
const Name= 'aruna';             //o/p----> Reference error 
