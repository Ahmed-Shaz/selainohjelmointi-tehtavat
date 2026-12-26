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