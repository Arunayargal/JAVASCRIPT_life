// ternary operator task 

//1. If the value of age is < 18, set the value of text to "Minor", otherwise to "Adult":
let age = 25;
let out = age < 18 ? "Minor" : "Adult";
console.log(out);


//2.Find the smallest among three numbers.
let a=30;
let b=29;
let c=25;
let result = a < b ? (a < c ? a : c) : (b < c ? b : c);
console.log(result);


// 3. leap year
let year = 2024;
let resu = year % 4 == 0 ? "Leap Year" : "Not a Leap Year";
console.log(resu);


// 4. temperature check
let temperature = 35 ;
let result1 = temperature > 30 ? "Hot" : "Normal";
console.log(result1);


// 5. Vowel or Consonant
let ch = "z";
let result2 = ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u" ? "Vowel" : "Consonant";
console.log(result2);


// 6. divisible by 5
let num = 25;
let result3 = num % 5 == 0 ? "Divisible by 5" : "Not divisible by 5";
console.log(result3);


// 7. greatest of 5 numbers
let p = 10;
let q = 25;
let r = 15;
let s = 40;
let t = 30;
let greatest = p > q ? p : q;
greatest = greatest > r ? greatest : r;
greatest = greatest > s ? greatest : s;
greatest = greatest > t ? greatest : t;
console.log("Greatest number is =", greatest);


// 8. Login Status
 let isLoggedIn = true;
let result4 = isLoggedIn ? "Welcome" : "Please Login";
console.log(result4);


// 9.  Grade Calculator
let marks = 10;
let output = marks >= 90 ? "A" :
            marks >= 70 ? "B" :
            marks >= 65 ? "C" :
            marks >= 45 ? "D" :
            "not passed ";
console.log(output);

