
// Wraps XMLHttpRequest in a Promise and shows 5 Finnish fake members on the page.

//Part 1: getMembers
// Returns a Promise. When it is fulfilled, it gives an array of `count` users.
const getMembers = count => new Promise((resolve, reject) => {
  // The address of the server, with the number of users we want
  const apiUrl = `https://api.randomuser.me/?nat=FI&results=${count}`;

  // 1) Create a new request object.
  const request = new XMLHttpRequest();

  // 2) Prepare a GET request (it is not sent yet).
  request.open("GET", apiUrl);

  // 3) Callback: runs when the server has answered.
  request.onload = () => {
    if (request.status === 200) {
      // Success: turn the text into an object and give the users to the Promise.
      resolve(JSON.parse(request.response).results);
    } else {
      // The server answered, but with an error code (for example 404 or 500).
      reject(new Error("HTTP " + request.status));
    }
  };

  // 4) Callback: runs when there is no connection at all.
  request.onerror = () => reject(new Error("Network error"));

  // 5) Send the request; the code continues immediately.
  request.send();
});

// Part 2: Show the members on the page.
const displayFiveFinnishFakeMembers = () => {
  // Find the list and the message place on the page.
  const list = document.querySelector("#list");
  const message = document.querySelector("#message");

  // Clear the old names and the old message.
  list.textContent = "";
  message.textContent = "";

  // Ask for 5 members; the Promise answers later.
  getMembers(5)
    .then(members => {
      // Runs when the Promise is fulfilled: members is an array of users.
      members.forEach(user => {
        const item = document.createElement("li");                  // new <li>
        item.textContent = user.name.first + " " + user.name.last;  // first and last name
        list.appendChild(item);                                     // put it into the <ul>
      });
    })
    .catch(err => {
      // Runs when the Promise is rejected: show the error on the page.
      message.textContent = "Error: " + err.message;
    });
};

// Part 3: start the application.
function initiateApplication() {
  // When the button is clicked, load and show the members.
  const fetchButton = document.querySelector("#b1");
  fetchButton.addEventListener("click", displayFiveFinnishFakeMembers);
}

// Run initiateApplication when the page has loaded.
window.addEventListener("load", () => {
  initiateApplication();
});