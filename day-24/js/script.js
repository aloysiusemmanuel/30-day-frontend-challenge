const heading = document.querySelector('h1');
const paragraph = document.querySelector('p');
const body = document.querySelector('body');
const button = document.querySelector('button');
const image = document.querySelector('img')
const list = document.querySelector('ul');

heading.textContent = 'I just used JS to change this h1. ';

//changing style directly
heading.style.color = 'teal';
//changing style using CSS class
heading.classList.add('hightlight')

//switch with toggle on and off
paragraph.classList.toggle('hightlight'); //on
paragraph.classList.remove('hightlight'); //of

//changing of attribute
image.src = 'images/image.png';

//creating new element and adding to the list
const item = document.createElement('li');
item.textContent = 'I am just adding this using Js';
list.append(item);

//Mood Changer
function moodChanger(){
    heading.textContent = 'Omo this 30 day challenge nah real challenge ooooo...';
    body.classList.toggle('mood');
}
moodChanger();
