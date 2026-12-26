const blue = document.querySelector("#blue");
const gray = document.querySelector("#gray");
const reset = document.querySelector("#reset");

blue.addEventListener("click", () => {
document.body.style.backgroundColor = "blue";
});

gray.addEventListener("click", () => {
document.body.style.backgroundColor = "gray";
});

reset.addEventListener("click", () => {
document.body.style.backgroundColor = "white";
});