var degree = Number(prompt("Enter your degree (0-100)"));

if (degree < 0 || degree > 100 || isNaN(degree)) {
    alert("Invalid degree! Please enter a number between 0 and 100.");
} else if (degree >= 90) {
    alert("Grade: A");
} else if (degree >= 80) {
    alert("Grade: B");
} else if (degree >= 70) {
    alert("Grade: C");
} else {
    alert("Grade: F");
}