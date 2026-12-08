// א1
function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
}

function reverseText(text) {
    let reversed = "";

    for (let char of text) {
        reversed = char + reversed;
    }

    return reversed;
}

function getUserName(email) {
    email = email.toLowerCase();
    let atIndex = email.indexOf("@");

    return email.slice(0, atIndex);
}

console.log(capitalize("hello"));
console.log(reverseText("shalom"));
console.log(getUserName("Rachel.Cohen@Mail.com"));


// א2
function randomBetween(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

let highest = 0;
let lowest = 7;
let sum = 0;

for (let i = 0; i < 5; i++) {
    let roll = randomBetween(1, 6);

    console.log(roll);

    highest = Math.max(highest, roll);
    lowest = Math.min(lowest, roll);
    sum += roll;
}

console.log("הגבוה ביותר: " + highest);
console.log("הנמוך ביותר: " + lowest);

let average = sum / 5;
average = Math.round(average * 100) / 100;

console.log("הממוצע: " + average);