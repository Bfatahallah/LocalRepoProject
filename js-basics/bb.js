function myfunction() {
    // Prompt for Name and Age
    let userName = prompt("Please enter your name:");
    if (userName === null || userName.trim() === "") {
        alert("Operation cancelled.");
        return; // stop function
    }

    let userAge = prompt("Please enter your age:");
    if (userAge === null || userAge.trim() === "" || isNaN(userAge)) {
        alert("Operation cancelled or invalid age.");
        return; // stop function
    }

    // Convert userAge to a number
    userAge = parseInt(userAge);

    // Calculate Year of Birth
    let currentYear = new Date().getFullYear();
    let yearOfBirth = currentYear - userAge;

    // Display the Result
    alert("Hello " + userName + "! You were born in " + yearOfBirth + ".");
}