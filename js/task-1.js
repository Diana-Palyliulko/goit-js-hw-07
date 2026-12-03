'use strict';
const numbCat = document.querySelector('#categories');
const item = document.querySelectorAll('.item');
console.log(`Number of categories: ${numbCat.children.length}`);
const menu = document.querySelectorAll('.list');
item.forEach((category) => {
  console.log(`Category: ${category.firstElementChild.textContent}`);
  console.log(`Elements: ${category.lastElementChild.children.length}`);
});
