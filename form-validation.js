// Get all necessary elements from the DOM
const form = document.querySelector('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');

/**
 * shows a validation error message.
 * @param {HTMLElement} input - The input element (e.g., username, email).
 * @param {string} message - The error message to display.
 */
function showError(input, message) {
    // acces the parent .input-group element
    const formControl = input.parentElement;
    // set class to error and remove success
    formControl.className = 'input-group error';
    // find the small tag and insert the error message
    let small = formControl.querySelector('small');
    if (!small) {
        small = document.createElement('small');
        formControl.appendChild(small);
    }
    small.innerText = message;
}

/**
 * Shows a validation success state.
 * @param {HTMLElement} input 
 */
function showSuccess(input) {
    const formControl = input.parentElement;
    // Set class to success and remove error
    formControl.className = 'input-group success';
    // Hide the small tag if it exists
    let small = formControl.querySelector('small');
    if (small) {
        small.innerText = '';
        formControl.className = 'input-group success';
    }
}

/**
 * Checks if the email is valid using a simple regex pattern.
 * @param {HTMLElement} input - The email input element.
 * @returns {boolean} True if email is valid.
 */
function checkEmail(input) {
    // basic regex for email format validation
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    if (re.test(input.value.trim())) {
        showSuccess(input);
        return true;
    } else {
        showError(input, 'Email is not valid.');
        return false;
    }
}

/**
 * Checks for required fields and validates their length.
 * @param {Array<HTMLElement>} inputArr - An array of input elements to check.
 * @returns {boolean} True if all fields pass length and required checks.
 */
function checkRequiredAndLength(inputArr) {
    let isValid = true;

    inputArr.forEach(function(input) {
        // check if empty
        if (input.value.trim() === '') {
            showError(input, `${input.id.charAt(0).toUpperCase() + input.id.slice(1)} is required`);
            isValid = false;
            return; // skip length check if empty
        }

        // ceck for minimum length (only if not empty)
        let min = 3; // Minimum length for username
        let max = 15; // Maximum length for username

        if (input.id === 'password') {
            min = 6; // Minimum length for password
            max = 25; // Maximum length for password
        }

        if (input.value.length < min) {
            showError(input, `${input.id.charAt(0).toUpperCase() + input.id.slice(1)} must be at least ${min} characters`);
            isValid = false;
        } else if (input.value.length > max) {
            showError(input, `${input.id.charAt(0).toUpperCase() + input.id.slice(1)} must be less than ${max} characters`);
            isValid = false;
        } else {
            // Only show success if all checks pass *for this specific field*
            showSuccess(input);
        }
    });

    return isValid;
}


// Event Listener for Form Submission
form.addEventListener('submit', function(e) {
    // Prevent the default form submission (page reload)
    e.preventDefault();

    // Perform all validations
    const isRequiredAndLengthValid = checkRequiredAndLength([username, password]);
    const isEmailValid = checkEmail(email);

    // If all individual checks return true, the entire form is valid
    if (isRequiredAndLengthValid && isEmailValid) {
        // Here you would typically send the data using fetch() or XMLHttpRequest
        alert('Form submitted successfully! (No actual submission was performed)');
        // Optional: Reset form after successful submission
        // form.reset();
    }
});