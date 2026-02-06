let word = prompt("Enter the word or something");
let noSpaces = word.toLowerCase().replace(/\s+/g, "");

let reverseWord = "";
for (let i = noSpaces.length - 1; i >= 0; i--) {
    reverseWord += noSpaces[i];
}

if (noSpaces === reverseWord) {
    console.log("true or something");
} else {
    console.log("false or something");
}