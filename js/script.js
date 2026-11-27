
// Get the calculator display
const display = document.getElementById("display");

// Add numbers and operators to the display
function append(value) {
    display.value += value;
}

// Clear the entire display
function clearDisplay() {
    display.value = "";
}

// Delete the last character
function deleteLast() {
    display.value = display.value.slice(0, -1);
}

// Calculate the result
function calculate() {
    try {
        if (display.value.trim() === "") {
            return;
        }

        // Allow only calculator characters
        if (!/^[0-9+\-*/%.() ]+$/.test(display.value)) {
            display.value = "Error";
            return;
        }

        const result = Function(
            '"use strict"; return (' + display.value + ')'
        )();

        if (!Number.isFinite(result)) {
            display.value = "Error";
        } else {
            display.value = Number.isInteger(result)
                ? result
                : parseFloat(result.toFixed(10));
        }

    } catch (error) {
        display.value = "Error";
    }
}
