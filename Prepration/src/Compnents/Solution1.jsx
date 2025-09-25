// Question 1: E-commerce company, "FreshMart", has a website that allows customers to browse and purchase fresh produce. They want to implement a feature that calculates the total cost of the items in the shopping cart. The cart contains objects with properties name, price, and quantity. Write a JavaScript function that takes an array of objects representing the items in the cart as an input and returns the total cost.

// For example, if the input is:

// [
//   { name: "Apples", price: 2.50, quantity: 3 },
//   { name: "Bananas", price: 1.00, quantity: 4 },
//   { name: "Oranges", price: 3.00, quantity: 2 }
// ]
// The function should return 17.50.

// Note that this function should be able to handle any number of items in the cart and should not modify the original array.

// Write your solution in JavaScript.

// solution

import React from "react";

function Solution1() {
  let data = [
    { name: "Apples", price: 2.5, quantity: 3 },
    { name: "Bananas", price: 1.0, quantity: 4 },
    { name: "Oranges", price: 3.0, quantity: 2 },
  ];

  // Function to calculate total cost
  function calculateTotal(cart) {
    return cart.reduce((total, item) => total + item.price * item.quantity, 0);
  }

  const totalCost = calculateTotal(data);

  return <div><h1>Total Cost: ${totalCost.toFixed(2)}</h1>  </div>;
}

export default Solution1;