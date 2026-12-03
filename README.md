# JS Session 1 Homework

## 1. Notes on var, let and const

### var
`var` is the old way of creating variables in JavaScript. We don't use it much anymore because it can cause confusing bugs. Even if you declare a `var` inside an `if` block or a loop, it can still be accessed outside that block. It also lets you declare the same variable name again without giving any error.

```js
var city = "Bengaluru";
var city = "Mysuru"; // no error, it just overwrites the value
console.log(city);
```

### let
`let` is the modern way to make variables when the value might change later. It stays inside the `{ }` block where you declare it (block scoped), so it doesn't leak outside like `var`. You can update its value later, but you cannot redeclare it with `let` again in the same block.

```js
let score = 50;
score = 75; // works fine
console.log(score);
```

### const
`const` stands for constant. We use it when the value is fixed and won't change later. You must give it a value when you create it, and if you try to reassign it later JavaScript throws an error. It is good practice to use `const` by default unless you know the value needs to change.

```js
const birthYear = 2008;
// birthYear = 2009; // this gives an error
console.log(birthYear);
```

## 6. Reading
Read the "Variables", "Data types", and "Type Conversions" chapters on javascript.info.
