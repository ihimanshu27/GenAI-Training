// one way to use inline suggestions of Github copilot
var name = "Himanshu";
var age = 22;
var city = "New Delhi";
var country = "India";
var state = "Delhi";
// 2nd way to use inline suggestions of Github copilot
// Function to display user information
function displayUserInfo() {
    console.log("Name: " + name);
    console.log("Age: " + age);
    console.log("City: " + city);
    console.log("State: " + state);
    console.log("Country: " + country);
}

// Call the function to display user information
displayUserInfo();  

// 3rd way to use inline suggestions of Github copilot is ctrl + i

// Function to check if a string is a palindrome
function isPalindrome(str) {
    str = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    return str === str.split('').reverse().join('');
}

// Test the palindrome function
console.log(isPalindrome("racecar"));  // true
console.log(isPalindrome("hello"));    // false
console.log(isPalindrome("A man, a plan, a canal: Panama"));  // true
console.log(isPalindrome("No 'x' in Nixon"));  // true