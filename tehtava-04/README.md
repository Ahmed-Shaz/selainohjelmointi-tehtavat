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