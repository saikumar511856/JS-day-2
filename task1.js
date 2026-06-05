let marks = 65;

let result = marks >= 35 ? "Pass" : "Fail";
console.log(`Result: ${result}`);

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 75) {
    console.log("Grade B");
} else if (marks >= 60) {
    console.log("Grade C");
} else if (marks >= 35) {
    console.log("Grade D");
} else {
    console.log("No Grade");
}