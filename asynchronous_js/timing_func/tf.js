
//! types of timing function 
//& setTimeout          ---> executes the function once after a specified delay (in milliseconds).  and executed only once.
//~ syntax
// setTimeout(() => {
// }, timeout);

// console.log("starting....");
//* setTimeout()
// setTimeout(() => {
    // console.log("fetching the data.....");
//     alert("fetching the data!!!")
// }, 5000);

//* setinterval()
// setInterval(() => {
//     console.log("fetching data....");
// }, 2000);

// console.log("ended....");
// console.log("hgfgsrgatr");



//* clearTimeout()
// let login=false;
// console.log("starting....");
// let logintimer=setTimeout(() => {
//     alert("fetching data....");
// }, 2000);
// login? clearTimeout(logintimer): "";


//* clearIntrval()
// let login=false;
// console.log("starting....");
// let logintimer=setInterval(() => {
//     alert("login page alert....(After 2 sec)");
// }, 2000);

// setTimeout(() => {
//     clearInterval(logintimer)
// }, 4000);
// login ? clearInterval(logintimer): "";

let count=0;
let logintimer=setInterval(() => {
    alert("login page alert....(After 2 sec)");
count++;

if (count === 3){
    clearInterval(logintimer)
    console.log("end..");
}
}, 2000);