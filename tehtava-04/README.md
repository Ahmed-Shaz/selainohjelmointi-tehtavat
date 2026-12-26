## 1. HTML DOM

### What is the HTML DOM?
When the browser opens an HTML page, it makes a tree of it in its memory. This tree is called the DOM (Document Object Model). Every tag, every text and every comment in the page is one node in this tree.

### What can JavaScript do with the HTML DOM?
JavaScript can find nodes in the page and change them. For example, it can change a text, add or remove a class, change a link, or create a new element and add it to the page. It can also listen to events like a click. When the DOM changes, the browser draws the page again at once, so the page does not need to reload.

### Node types
- Document node: the top of the tree. All other nodes are inside it.
- Element node: an HTML tag, for example `<li>` or `<h1>`. It can have attributes and other nodes inside it.
- Text node: the text inside a tag, for example the word "Hello" in `<p>Hello</p>`.
- Comment node: an HTML comment like `<!-- note -->`.

### Criticism of the HTML DOM
The DOM is powerful, but it is not easy to use. The commands are long, for example `document.createElement` and `document.querySelector`. If we change the page from many places in the code, it is easy to forget something. Then the page and the data are not the same anymore. Also, if we make many changes again and again, the page can become slow.

## 2. Event handlers

### 1. HTML attribute (inline)
We write the JavaScript code directly inside an HTML attribute (like onclick, onchange or onmouseover).

Example:
```html
<button onclick="alert('Button clicked!')">Click me</button>
```
- Pros: It is very quick and easy to write for small tests or demos. We can see directly in the HTML which element starts the action.

- Cons: It makes bigger projects messy and hard to maintain, because HTML and JavaScript are mixed together. Also, inline scripts are often blocked by content security policies, because they can increase the risk of XSS (cross-site scripting).

### 2. DOM property (onclick)
We select the HTML element in JavaScript and assign a function to its event property.

Example:
```js
const btn = document.querySelector("button");
btn.onclick = function () {
  console.log("Button clicked!");
};
```
- Pros: HTML and JavaScript stay in separate files. The syntax is simple and easy to read for easy things.

- Cons: Each element can have only one handler for one event type. If we write a second `btn.onclick = ...`, it completely replaces the first one. We also cannot use options like `once`, `capture` or `passive`.

### 3. addEventListener (recommended)
This is the modern standard way to attach events in JavaScript.

Example:
```js
const btn = document.querySelector("button");

btn.addEventListener("click", function () {
  console.log("First handler");
});

btn.addEventListener("click", function () {
  console.log("Second handler");
});
```
- Pros: It keeps the code clean and separated. We can add many handlers to the same event without overwriting the old ones. It has options like `once`, `capture` and `passive`, and we can remove a handler with `removeEventListener()`.

- Cons: The syntax is a little bit longer. If we want to remove the listener later, we must use a named function (not an anonymous one).

## 3. Message application

Files: `kohta3.html` and `kohta3.js`

### The requirement
The application has one message box. When we write something in it and click the button, the message is added below. We can add as many messages as we want. The new messages do not replace the old ones.

### How I made it
First I made the HTML file. It has a text area with 4 rows and 40 columns. It also has a placeholder text, which tells the user to write a message. Below the text area there is a button "Add a new message!". Under the button there is an empty `div`. The new messages will appear inside this `div`.

Then I wrote the JavaScript file. At the top, I made three `const` variables. They keep the text area, the button and the `div`.

After that, I added a click event to the button. When the button is clicked, the function does these steps:
1. It reads the text from the text area and removes extra spaces with `trim()`.
2. If the text is empty, it stops and does nothing.
3. It creates a new `p` element and puts the text inside it.
4. It adds the `p` element to the `div` below the old messages, so the old messages stay.
5. It clears the text area and puts the cursor back in it.

### Screenshot
![Tulos](kuvat/kohta3.png)

## 4. Background buttons

Files: `kohta4.html` and `kohta4.js`

### The requirement
The page has three buttons. The first button changes the page background to blue. The second button changes it to gray. The third button changes it back to white.

### How I made it
In the HTML file I made three buttons: Blue, Gray and Reset. Each button has its own id.

In the JavaScript file I made three `const` variables, one for each button. Then I added a click event to each button. When a button is clicked, the function changes the background color of the page with this line:

```js
document.body.style.backgroundColor = "blue";
```

`document.body` is the body of the page, and `style.backgroundColor` is the background color. The Gray button sets "gray" and the Reset button sets "white" in the same way.

### Screenshot
![Tulos](kuvat/kohta4.png)

## 5. Event propagation and default actions

### Why would you sometimes want to control event propagation?
When we click on an element, the event goes up to its parent elements too. Sometimes we do not want this. We can stop it with `event.stopPropagation()`. For example, a card can open when we click it, and the card has a "Delete" button inside. When we click Delete, we want only the delete to happen. We do not want the card to open too.

### Why would you sometimes want to prevent a default action?
Some elements have a default action in the browser. For example, a form reloads the page when we submit it. If we want to use our own JavaScript code, we stop this with `event.preventDefault()`. For example, I use it in the form of my Club Register. The page does not reload, so I can check the input first and show an error message.

### What is debouncing an event?
Debouncing means waiting until the user stops doing something before we run the function. For example, in a search box the `input` event runs after every letter. With debouncing, the search runs only after the user stops typing for a short time. This makes the page faster, because the code does not run too many times.

## 6. Balloon

Files: `kohta6.html` and `kohta6.js`

### The requirement
The page shows a balloon emoji. The up arrow makes it 10% bigger and the down arrow makes it 10% smaller. If the balloon gets too big, it explodes. The page must not scroll when we press the arrow keys.

### How I made it
I made a variable `size` for the font size of the balloon. The key function checks which arrow key was pressed. For the up arrow it multiplies the size with 1.1, and for the down arrow with 0.9. Then it sets the new size to the balloon with `style.fontSize`. I used `preventDefault()` for the arrow keys, so that the page does not scroll.

When the size is bigger than 200, the balloon text changes to the explosion emoji. After that I remove the key listener with `removeEventListener`, so the keys do nothing anymore. For this I used a named function, because an anonymous function cannot be removed.

### Screenshot
![Tulos](kuvat/kohta6.png)