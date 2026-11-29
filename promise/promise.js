//~ promise ---> is an object that represents the eventual completion or failure of an asynchronous operation.
//& fetch is a inbuilt keyword used to access , delete or update the data.
//& by default method is get.
//& for handling the promise there must be a promise to handle the promise we use fetch method.
// & why fetch returns the promise ???  --->
//  whenever we are accessing the data we dont no the how much time the task will be so that's why fetch will return promise
//& 2 ways to handle promise.      1. tradition    2. modern.

//~ 3 traditional ways to handle promise ---> then(non readable data and it will check the succes state), catch(it will always check the rejection state), finally
//! api-----https://fakestoreapi.com/products
//! task----->  api-----https://fakestoreapi.com/users
//! json----> 

//& then()-----> hof 
// let Fectingdata=fetch("https://fakestoreapi.com/products")
// .then((resp) => {
//     return resp.json();
// }).then((data)=> {
//     console.log(data);
// })

// let Fectchdata=fetch("https://fakestoreapi.com/users")
// .then((resp) => {
//     return resp.json();
// }).then((data)=> {
//     console.log(data);
// })

//& catch()
// let Fectingdata=fetch("https://fakestoreapi.com/products")
// .then((resp) => {
//     return resp.json();
// }).then((data)=> {
//     console.log(data);
// }).catch((err)=>{
//     console.log(err.message);
//     console.log("something went wrong");
// })

//& catch()-----> it will execute even though it is succesfull state or rejected state
// let Fectingdata=fetch("https://fakestoreapi.com/products")
// .then((resp) => {
//     return resp.json();
// }).then((data)=> {
//     console.log(data);
// }).catch((err)=>{
    // console.log(err.message);
//     console.log("something went wrong");
// }).finally(()=>{
//     console.log("done with execution.....");
    
// })


//~ modern approach(async, await)
//! await
// let data= await fetch("https://fakestoreapi.com/products");
// let finaldata= await data.json()
// console.log(finaldata);
// console.log(typeof finaldata);

//! async
async function Fectingdata() {
    let data = await fetch("https://fakestoreapi.com/products");
    let finaldata=await data.json();
    console.log(finaldata);
    // finaldata.map((items)=> console.log(items.id))
    // finaldata.map((items)=>{
    //     let {id,title,rating}=finaldata
    //     console.log(id,title);
    // })
    finaldata.map(({id,title,rating})=>{
        console.log(id,title,rating);
    })
}
Fectingdata()


//& try (if we want to try all the execution part) and catch block
// async function Fectingdata() {
//     try{
//         let data = await fetch("https://kestoreapi.com/users");
//         let finaldata=await data.json();
//         console.log(finaldata);
//     }catch(err){
//         console.log(err.message);
//         // console.log("something went wrong....");
//     }
// }
// Fectingdata()