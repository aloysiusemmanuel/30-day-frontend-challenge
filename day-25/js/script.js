const counter = document.getElementById('counter');
const displayBtn = document.getElementById('display');
const addBtn = document.getElementById('add');
const subtractBtn = document.getElementById('subtract');
const resetBtn = document.getElementById('reset');


let count = 0;
function addOne(){
    count++;
    display.textContent = count;
}

function minusOne(){
    count--;
    display.textContent = count;
}

function reset(){
    count = 0;
    display.textContent = count;
}

addBtn.addEventListener('click', addOne);
subtractBtn.addEventListener('click', minusOne);
resetBtn.addEventListener('click', reset);

const inputName = document.getElementById('inputtext');
const previewText = document.getElementById('showtext');

inputName.addEventListener('input', function(){
    const previewName = inputName.value;
    previewText.textContent = `Hello, ${previewName}!`;
});

const form = document.getElementById('signup-form');
const fullName = document.getElementById('input-fullname');
const yourEmail = document.getElementById('input-email');
const message = document.getElementById('the-message');

form.addEventListener('submit', function(event){
    event.preventDefault();

    const nameValue = fullName.value.trim();
    const emailValue = yourEmail.value.trim();

    if (nameValue === '' && !emailValue.includes('@')){
        message.textContent = 'Please enter your valid name and a valid email.';
        message.className = 'error';

        
    } else{
        message.textContent = `Thanks, ${nameValue}! You are signed up.`;
        message.className = 'success';

        form.reset();
    }
})
