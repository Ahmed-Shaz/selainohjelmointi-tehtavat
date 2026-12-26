// Starting size of the balloon in pixels
let size = 40;

// The balloon emoji (the <p> element in the HTML)
const balloon = document.querySelector("#balloon");

// Named function, so that we can remove it later
function handleKey(e) {
  if (e.key === "ArrowUp") {
    e.preventDefault();   // stop the page from scrolling
    size = size * 1.1;    // make the balloon 10% bigger
  } else if (e.key === "ArrowDown") {
    e.preventDefault();   // stop the page from scrolling
    size = size * 0.9;    // make the balloon 10% smaller
  }

  // Show the new size (CSS needs a unit, so we add "px")
  balloon.style.fontSize = size + "px";

  // If the balloon is too big, it explodes
  if (size > 200) {
    balloon.textContent = "💥";                          // replace the balloon with an explosion
    document.removeEventListener("keydown", handleKey);  // the keys do nothing anymore
  }
}

// Listen to key presses on the whole page
document.addEventListener("keydown", handleKey);