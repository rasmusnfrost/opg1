"use strict";

const websiteBody = document.body;

const headingOne = document.querySelector("h1");

websiteBody.style.background = "yellow";

headingOne.style.fontSize = "3rem";
headingOne.style.color = "Maroon";

const paragraph = document.querySelector("p");
paragraph.style.fontSize = "2rem";
paragraph.style.fontWeight = "700";

const listItemOne = document.querySelector("#list-item-one");
const listItemTwo = document.querySelector("#list-item-two");
const listItemThree = document.querySelector("#list-item-three");

listItemOne.style.listStyleType = "circle";
listItemTwo.style.listStyleType = "disc";
listItemThree.style.listStyleType = "square";

const unorderedList = document.querySelector("ul");
unorderedList.style.fontSize = "22px";    
