const display = document.querySelector('.display'); // use querySelector for class
const buttons = document.querySelectorAll('button');
const specialchars = ['%', '=', '+', '-', '*', '/'];

let output = '';

const calculate = (btnValue) => {
    if (btnValue === 'AC') {
        output = ''; // clear everything
    } else if (btnValue === 'DEL') {
        output = output.slice(0, -1); // delete last character
    } else if (btnValue === '=') {
        try {
            // replace % with /100 for percentage calculation
            output = eval(output.replace('%', '/100')).toString();
        } catch {
            output = "Error"; // handle invalid expressions
        }
    } else {
        output += btnValue; // append button value
    }
    display.value = output;
};

buttons.forEach((button) => {
    button.addEventListener('click', (e) => calculate(e.target.dataset.value));
});
