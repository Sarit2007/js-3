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
