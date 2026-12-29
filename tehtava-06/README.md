## 1. JS-MODULE-T-1
### a. What are modules in JavaScript?
A module is a separate JavaScript file that holds its own code,
such as functions and data. Everything inside it is private by default,
and only what we `export` can be used in other files with `import`.

### b. What kinds of benefits can modules provide?
- The code stays organised, and it is easy to know which function or data is in which file.
- Names do not clash, because the same name can be used in different files.
- A module keeps its inner parts private, so one part cannot break another.
- We import only what we need, and the code is easy to reuse and change.