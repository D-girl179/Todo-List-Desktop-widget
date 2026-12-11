// // DOM manipulation

// //select an element and save the reference to a avariable

// const a = document.querySelector("a"); 
// //changed the text of the a tag
// a.textContent = "Landing page for entrance"

// //create a new node - you need a parent
// const section = document.querySelector("section");

// const newpara = document.createElement("p")
// newpara.textContent = "This is a new text";

// //adding to html
// section.appendChild(newpara);

// //removal of a node
// section.removeChild(newpara);
// //or newpara.remove();

// //manipulating styles
// a.style.background = "red";
// a.style.padding = "10px";

// //Events
//  const btn = document.querySelector("button");

//  function callMe() {
//     document.body.style.backgroundColor = "olive";
//  }

//  btn.addEventListener("click", callMe);

//  //array

//  const sample = ["check", "trust", "headache"];

//  console.log(sample.lenght);
//start
const btn = document.querySelector("button");
const input = document.querySelector("input");
const list = document.querySelector("ul");
const para = document.querySelector(".summary");

const shoppingList = [];

function addItemToList(e) {
//prevents the page from refreshing when the enter keybutton is clicked
e.preventDefault();
//value of the input(creating a variable to store the input value)
const inputValue = input.value.trim(); // trim() removes whitespace from both ends of a string

//if the input is empty, stop this code 
if(!inputValue) return;  
shoppingList.push(inputValue);

input.value = ""; //clears the input field after adding an item

//creating new variable
const li = document.createElement("li");

const liWrapper = document.createElement("div");
liWrapper.classList.add("li-wrapper");

const liNumber = document.createElement("div");
liNumber.classList.add("li-number");
const numImg = document.createElement("img");
numImg.src = "./4.png";
const numSpan = document.createElement("span");
numSpan.textContent = shoppingList.length;
liNumber.append(numImg, numSpan);

const liText = document.createElement("div");
liText.classList.add("li-text");
const textImg = document.createElement("img");
textImg.src = "./3.png";
const span = document.createElement("span");
span.textContent = inputValue;
liText.append(textImg, span);

const liRemove = document.createElement("div");
liRemove.classList.add("li-remove");
const removeImg = document.createElement("img");
removeImg.src = "./2.png";
const button = document.createElement("button");
button.textContent = "Remove";
liRemove.append(removeImg, button);

liWrapper.append(liNumber, liText, liRemove);
li.appendChild(liWrapper);
list.appendChild(li);

if(shoppingList.length == 0) {
    para.textContent = "Shopping list is empty";
}else{
    para.textContent = `You have ${shoppingList.length} items in your list`;
}

button.addEventListener("click", function() {
    const index = shoppingList.indexOf(span.textContent);
    shoppingList.splice(index, 1); //removes the item from the shopping list array
    li.remove(); //removes the li from the ul
    if(shoppingList.length == 0) {
    para.textContent = "Shopping list is empty";
}else{
    para.textContent = `You have ${shoppingList.length} items in your list`;
}
})

input.focus(); //focuses the input field after adding an item
}
btn.addEventListener("click", addItemToList);