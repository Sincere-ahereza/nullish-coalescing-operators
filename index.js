//The nullish coalescing operator (??) in JavaScript is a logical operator that
//  returns the right-hand operand when the left-hand operand is null or undefined,
//  and otherwise returns the left-hand operand.

let userInput = null;
let defaultValue = "Default text";

let result = userInput ?? defaultValue;

console.log(result); // Output: "Default text"

let game;//undefined
let game2=null; //null
let game3=`sonic` //string
console.log(
    game2 ?? game3
)

let user;
console.log(user ?? "Guest");

let score=0//falsy
console.log(score ?? "no score registered");