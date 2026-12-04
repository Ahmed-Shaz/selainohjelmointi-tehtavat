## 1. JS-GENERAL-T-BASICS-1
### a. "intomieli" :
 This represents a string. Inside these quotations "" any text will appear as it is written inside these quotations when printed.

### b. == :
Basically this is known as loose equality operator. If we have values of different types at both sides JS converts the type and then gives the answer. For example if I have 7 euro in coins and second person has 7 euro note (7 == "7")the JS will see only 7 euros it does not care about coin and in note. So after that it gives the answer true while using this operator.

### c. === :
This is a strict equality operator. There should be the same values and the same type on both sides while using this operator.For example if we have 7 === 7 the answer will be true. If we have 7 === "7" the answer will be false.

### d. "Se" + " " + "on" + " " + "totta" + ".";
So here we have a sentence Se on totta. These words with a full stop are inside the quotations usually we call the word inside the quotations a string and the plus(+) sign joins all these words into one contiuous line/sentence and a string that contains a space " " creating the space between words. In Js we create the space by using a string that contains a space " " otherwise the sentence will appear like this without these empty quotations or space inside it. Seontotta.

### e. var port = 3001; var currentPort = port || 3000;
Here the || operator means OR. It takes the left value if it is truthy, otherwise it takes the default value 3000.
Here port is 3001, so currentPort is 3001.

### f. Saldo
It prints "Raha ei ole". Because saldo is 0.
0 is a falsy value. So the else block runs.
If saldo was 10, it would print "Raha on", because 10 is a truthy value.
Other falsy values are for example NaN, null, "", false and undefined.

## 2. JS-GENERAL-T-BASICS-2
The code does not work because cNumber is a const variable so it is giving the error. First it prints 25, then there is a TypeError. A const variable cannot be changed. We need to change const into let to get the positive result. Afetr the change it prints 25 and 30.

## 3. JS-GENERAL-P-BASICS-1

Code: [kohta3.js](kohta3.js)

![kohta 3a](kuvat/kohta3a.png)

![kohta 3b](kuvat/kohta3b.png)

## 4. JS-GENERAL-P-BASICS-2

Code: [kohta4.js](kohta4.js)

![kohta 4](kuvat/kohta4.png)

## 5. JS-ARRAY-T-BASICS-2
### a. Can the same array contain numbers and objects at the same time?
Yes an array can contain numbers and objects at the same time.

### b. Give one example of an array method that modifies the array in place, and one example of a method that returns a modified copy of the array.
In place method: reverse, because it reverses the original array.
Returns a copy: concat, because it makes a new copy and the original array stays the same.

### c. When checking the length of an array, are you using a property or a method of the array?
length is a property, not a method, because we use it without ().

## 6. JS-ARRAY-P-ARRAY-PROPERTIES-1

Code: [kohta6.js](kohta6.js)

![kohta 6](kuvat/kohta6.png)