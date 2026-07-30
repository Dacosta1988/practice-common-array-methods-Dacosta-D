// Task 1: Create the Order System
let drinks = ["Latte", "Tea", "Espresso"];
let pastries = ["Croissant", "Muffin", "Bagel"];

// Task 2: Log the number of drinks and pastries
console.log(drinks.length);
console.log(pastries.length);

// Task 3: Access orders using bracket notation
console.log(drinks[0]);
console.log(pastries[2]);

// Task 4: Access orders dynamically with variables
let drinkIndex = 1;
let pastryIndex = 0;

console.log(drinks[drinkIndex]);
console.log(pastries[pastryIndex]);

// Task 5: Loop through all drinks using .length
for (let i = 0; i < drinks.length; i++) {
  console.log(drinks[i]);
}

// Task 6: Add a new order and track length
drinks.push("flat white");

console.log(drinks.length);