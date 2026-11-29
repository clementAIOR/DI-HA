function isAnagram(str1, str2) {

    // Convert to lowercase, remove spaces and sort the letters
    const word1 = str1.toLowerCase().replace(/\s/g, "").split("").sort().join("");
    const word2 = str2.toLowerCase().replace(/\s/g, "").split("").sort().join("");

    // Compare the two strings and return a boolean
    return word1 === word2;
}

// Test the function
console.log(isAnagram("Astronomer", "Moon starer"));       // true
console.log(isAnagram("School master", "The classroom")); // true
console.log(isAnagram("The Morse Code", "Here come dots"));// true
console.log(isAnagram("Hello", "World"));                 // false