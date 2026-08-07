//& global scope----> it can be accesssd anywhere 

// var Name=' I am rani';
// function 
// function print(){
//     console.log(Name);
// }
// print()




//& script or block scope----> we can access only outside the block except var. and let and const we cannot access outside the block.
// {
       // var Name='aruna';
       //let Name='pinky';       // accessing outside is not possible incase of let and const.
//     const Name='Anju';
//     console.log(Name);
// }




//& Function scope----> (var,let,const) all 3 we can accsess only inside the function not outside the function.
function print(){
    const Name='pinku';
}
console.log(Name);   
print()