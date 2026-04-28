const list = document.querySelector("ul");
const newListItem = document.createElement("li");

newListItem.textContent = "Nieuw Item";
list.appendChild(newListItem);

console.log(list);
