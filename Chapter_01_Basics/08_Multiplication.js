// Step 1: Read the input number from standard input (stdin)
const data = require('fs').readFileSync(0, 'utf8');
const number = parseInt(data.trim(), 10);

// Step 2: Import the utility module for printf-style formatting
const util = require('util');

// Step 3: Check if the input is a valid number
if (isNaN(number)) {
    console.log("Please provide a valid number.");
} else {
    console.log(util.format("Multiplication Table for %d:", number));
    console.log("---------------------------------");
    
    // Step 4: Generate the table from 1 to 10 using %d placeholders
    for (let i = 1; i <= 10; i++) {
        const result = number * i;
        
        // util.format works exactly like printf
        const line = util.format("%d x %d = %d", number, i, result);
        console.log(line);
    }
}
