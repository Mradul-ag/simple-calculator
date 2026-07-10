// Get the display element
const display = document.getElementById('display');

// Append numbers or operators to the display
function appendToDisplay(input) {
    display.value += input;
}

// Clear the entire display
function clearDisplay() {
    display.value = '';
}

// Calculate the result using eval
function calculate() {
    try {
        // eval computes the string expression (e.g., "7+5*2")
        display.value = eval(display.value);
    } catch (error) {
        display.value = "Error";
    }
}