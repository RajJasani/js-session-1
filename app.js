// 2. About me
const myName = "Raj";
let myAge = 18;
const branch = "CSE (AI & ML)";
const year = "1st Year";
let city = "Bengaluru";
let hobby = "gaming and listening to music";
let isFirstTimeCoding = true;

console.log("--- About Me ---");
console.table({
  name: myName,
  age: myAge,
  branch: branch,
  year: year,
  city: city,
  hobby: hobby,
  isFirstTimeCoding: isFirstTimeCoding
});


// 3. Temperature converter
console.log("--- Temperature Converter ---");
const celsius = 37;
const fahrenheit = celsius * 9 / 5 + 32;
console.log(`${celsius}°C is ${fahrenheit}°F`);


// 4. Type report (all 8 data types)
console.log("--- Type Report ---");
let marks = 88;
let bigNumber = 9007199254740991n;
let course = "CSE AI ML";
let passed = true;
let emptyValue = null;
let notAssigned;
let uniqueId = Symbol("id");
let student = { name: "Raj", sem: 1 };

console.log("number:", typeof marks);
console.log("bigint:", typeof bigNumber);
console.log("string:", typeof course);
console.log("boolean:", typeof passed);
console.log("null:", typeof emptyValue);
// typeof null gives "object" even though null is its own separate type.
// I read on javascript.info that this is a very old bug from the first
// version of JS, and they never fixed it because changing it would break old websites.
console.log("undefined:", typeof notAssigned);
console.log("symbol:", typeof uniqueId);
console.log("object:", typeof student);


// 5. Predict and run (15 coercion / equality expressions)
console.log("--- Predict and Run ---");

// 1. Predicted: "52"
console.log("1:", "5" + 2);

// 2. Predicted: NaN -> GOT WRONG (actual: 3)
// Unlike +, the - operator tries to convert strings into numbers, so "5" becomes 5.
console.log("2:", "5" - 2);

// 3. Predicted: 2
console.log("3:", true + 1);

// 4. Predicted: 20
console.log("4:", "10" * "2");

// 5. Predicted: true
console.log("5:", 5 == "5");

// 6. Predicted: false
console.log("6:", 5 === "5");

// 7. Predicted: false -> GOT WRONG (actual: true)
// In JS, == has a special rule where null and undefined are equal to each other.
console.log("7:", null == undefined);

// 8. Predicted: false
console.log("8:", null === undefined);

// 9. Predicted: 1
console.log("9:", null + 1);

// 10. Predicted: 1 -> GOT WRONG (actual: NaN)
// In math, null becomes 0, but undefined becomes NaN, so NaN + 1 is still NaN.
console.log("10:", undefined + 1);

// 11. Predicted: false -> GOT WRONG (actual: true)
// With ==, JavaScript converts the empty string "" to number 0, so 0 == 0 is true.
console.log("11:", "" == 0);

// 12. Predicted: true
console.log("12:", "0" == false);

// 13. Predicted: true -> GOT WRONG (actual: false)
// NaN is never equal to anything in JS, not even to another NaN.
console.log("13:", NaN == NaN);

// 14. Predicted: true -> GOT WRONG (actual: false)
// Because both are strings, JS compares them character by character like dictionary order ("1" < "2").
console.log("14:", "10" > "2");

// 15. Predicted: true
console.log("15:", false == 0);
