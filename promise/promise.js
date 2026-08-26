//~ promise ---> is an object that represents the eventual completion or failure of an asynchronous operation.
//& fetch is a inbuilt keyword used to access , delete or update the data.
//& by default method is get.
//& for handling the promise there must be a promise to handle hence we use fetch .
//& 2 ways to handle promise.      1. tradition    2. modern

//~ 3 traditional ways to handle promise ---> then, catch, finally
//! api-----https://fakestoreapi.com/products
//! task----->  api-----https://fakestoreapi.com/users

let Fectingdata=fetch("https://fakestoreapi.com/products")
.then((resp) => {
    return resp.json();
}).then((data)=> {
    console.log(data);
})

let Fectchdata=fetch("https://fakestoreapi.com/users")
.then((resp) => {
    return resp.json();
}).then((data)=> {
    console.log(data);
})