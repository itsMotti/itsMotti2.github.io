let count = 0;

const plusButton = document.getElementById('plusBtn');
const minusButton = document.getElementById('minusBtn');
const countDisplay = document.getElementById('count');
const resetButton = document.getElementById('resetBtn');

plusButton.addEventListener('click', function() {
    count += 1;
    countDisplay.innerText = count;
});

minusButton.addEventListener('click', function() {
    if (count > 0){
        count -= 1;
    };
    countDisplay.innerText = count;
});

resetButton.addEventListener('click', function() {
    count = 0;
    countDisplay.innerText = count;
});







//QUESTIONS
//document.getElementById() selects the HTML element with the with the provided id
//addEventListener('click', function() {}) executes a function whenever a click event occurs on the element selected
//we need a count variable to store the value of the counter and make changes to it
//innerTest selects the text of the HTML element and changes it to the counter variable
//the document object doesn't exist in Node, so to interact with the DOM we have to run the program in the browser