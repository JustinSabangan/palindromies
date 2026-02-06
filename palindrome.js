let word = prompt("Enter the word or something");

function removeSpaces(str) {
    let result = "";
    for (let i = 0; i < str.length; i++) {
        if (str[i] !== " ") {
            result += str[i].toLowerCase();
        }
    }
    return result;
}

let noSpaces = removeSpaces(word);

let reverseWord = "";
for (let i = noSpaces.length - 1; i >= 0; i--) {
    reverseWord += noSpaces[i];
}

if (noSpaces === reverseWord) {
    console.log("true or something");
} else {
    console.log("false or something");
}