
import type { Problem } from '../types';

export const problems: Problem[] = [
  {
    id: 'arrow-conversion',
    title: '1. Arrow Function Conversion',
    description: `React relies heavily on arrow functions for cleaner syntax and lexical scoping. Convert the given standard function to an arrow function.

Example:
(1, 2) -> 3`,
    starterCode: `/**
 * Convert this function to an arrow function.
 * 
 * @param {number} a
 * @param {number} b
 * @return {number} The sum of a and b
 */
const solve = function(a, b) {
  return a + b;
}`,
    testCases: [
      { input: [1, 2], expected: 3 },
      { input: [10, -5], expected: 5 },
    ],
  },
  {
    id: 'implicit-return',
    title: '2. Implicit Return',
    description: `Arrow functions allow "implicit returns" for single-line expressions, making code like mapping lists very concise. Use .map() with an arrow function to square each number. Do not use the 'return' keyword or curly braces {}.

Example:
[1, 2, 3] -> [1, 4, 9]`,
    starterCode: `/**
 * Square each number in the array using an arrow function with implicit return.
 * 
 * @param {number[]} numbers
 * @return {number[]} Array of squared numbers
 */
const solve = (numbers) => {
  // Use .map() with implicit return
  
};`,
    testCases: [
      { input: [[1, 2, 3]], expected: [1, 4, 9] },
      { input: [[-2, 0, 2]], expected: [4, 0, 4] },
    ],
  },
  {
    id: 'template-literals',
    title: '3. Template Literals',
    description: `React developers frequently construct strings for UIs (like dynamic class names or messages). Use .map() to transform an array of user objects into strings using template literals (backticks).

Example:
[{ name: 'Alice', age: 25 }] -> ["Alice is 25 years old"]`,
    starterCode: `/**
 * Transform user objects into strings: "{name} is {age} years old".
 * 
 * @param {{name: string, age: number}[]} users
 * @return {string[]}
 */
const solve = (users) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ name: 'Alice', age: 25 }, { name: 'Bob', age: 30 }]], expected: ['Alice is 25 years old', 'Bob is 30 years old'] },
      { input: [[]], expected: [] },
    ],
  },
  {
    id: 'destructuring-params',
    title: '4. Object Destructuring',
    description: `In React components, we often destructure 'props' to access specific data cleanly. Practice this by using object destructuring inside the .map() callback function to extract 'name' and 'email' directly.

Example:
[{ id: 1, name: 'Jane', email: 'j@ex.com' }] -> ["Jane: j@ex.com"]`,
    starterCode: `/**
 * Return an array of strings "Name: Email".
 * Destructure the arguments in the .map() callback.
 * 
 * @param {{name: string, email: string, id: number}[]} users
 * @return {string[]}
 */
const solve = (users) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ id: 1, name: 'Jane', email: 'jane@example.com' }]], expected: ['Jane: jane@example.com'] },
      { input: [[{ id: 2, name: 'John', email: 'john@test.com' }]], expected: ['John: john@test.com'] },
    ],
  },
  {
    id: 'spread-array',
    title: '5. Spread Operator (Arrays)',
    description: `Merging arrays is a common task when updating lists in state. Return a new array containing all elements from 'arr1' followed by all elements from 'arr2' using the spread operator (...).

Example:
([1, 2], [3, 4]) -> [1, 2, 3, 4]`,
    starterCode: `/**
 * Merge two arrays using the spread operator.
 * 
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]} Combined array
 */
const solve = (arr1, arr2) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[1, 2], [3, 4]], expected: [1, 2, 3, 4] },
      { input: [[], [5]], expected: [5] },
    ],
  },
  {
    id: 'spread-object',
    title: '6. Spread Operator (Objects)',
    description: `You often need to merge configuration objects or props, where user options override defaults. Return a new object that merges 'defaults' and 'options', with 'options' taking precedence.

Example:
({ theme: 'light', size: 12 }, { size: 14 }) -> { theme: 'light', size: 14 }`,
    starterCode: `/**
 * Merge two objects. Keys in 'options' override 'defaults'.
 * 
 * @param {object} defaults
 * @param {object} options
 * @return {object} Merged object
 */
const solve = (defaults, options) => {
  // Your code here
  
};`,
    testCases: [
      { input: [{ theme: 'light', fontSize: 12 }, { fontSize: 14 }], expected: { theme: 'light', fontSize: 14 } },
      { input: [{ a: 1 }, { b: 2 }], expected: { a: 1, b: 2 } },
    ],
  },
  {
    id: 'immutable-add',
    title: '7. Immutable State: Add Item',
    description: `In React, you must not mutate state directly (e.g., no array.push). Instead, you create a new array. Add a new todo item to the 'todos' array by creating and returning a new array.

Example:
(['Buy milk'], 'Walk dog') -> ['Buy milk', 'Walk dog']`,
    requireNewReference: true,
    starterCode: `/**
 * Add a new todo to the list without mutating the original array.
 * 
 * @param {string[]} todos
 * @param {string} newTodo
 * @return {string[]} New array with the added todo
 */
const solve = (todos, newTodo) => {
  // Your code here
  
};`,
    testCases: [
      { input: [['Buy milk'], 'Walk dog'], expected: ['Buy milk', 'Walk dog'] },
      { input: [[], 'Code'], expected: ['Code'] },
    ],
  },
  {
    id: 'immutable-remove',
    title: '8. Immutable State: Remove Item',
    description: `Remove a todo by its ID without mutating the original array. The .filter() method is the standard pattern for deleting items in React state.

Example:
([{id: 1, text: 'A'}, {id: 2, text: 'B'}], 1) -> [{id: 2, text: 'B'}]`,
    requireNewReference: true,
    starterCode: `/**
 * Remove a todo by id without mutation.
 * 
 * @param {{id: number, text: string}[]} todos
 * @param {number} idToRemove
 * @return {object[]} New array with item removed
 */
const solve = (todos, idToRemove) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ id: 1, text: 'A' }, { id: 2, text: 'B' }], 1], expected: [{ id: 2, text: 'B' }] },
      { input: [[{ id: 1, text: 'A' }], 99], expected: [{ id: 1, text: 'A' }] },
    ],
  },
  {
    id: 'immutable-update',
    title: '9. Immutable State: Update Item',
    description: `Update the 'completed' status of a specific todo item. You must NOT mutate the object in place. Instead, use .map() to create a new array, and object spread to create a copy of the specific item being updated.

Example:
([{id: 1, completed: false}], 1) -> [{id: 1, completed: true}]`,
    requireNewReference: true,
    starterCode: `/**
 * Toggle the 'completed' status of the todo with the given id.
 * Return a new array and new objects for updated items.
 * 
 * @param {{id: number, completed: boolean}[]} todos
 * @param {number} idToToggle
 * @return {object[]}
 */
const solve = (todos, idToToggle) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ id: 1, completed: false }, { id: 2, completed: false }], 1], expected: [{ id: 1, completed: true }, { id: 2, completed: false }] },
      { input: [[{ id: 1, completed: true }], 1], expected: [{ id: 1, completed: false }] },
    ],
  },
  {
    id: 'derived-state',
    title: '10. Derived State',
    description: `A common React pattern is "derived state" - calculating data on the fly rather than storing it. Given a list of users, return an array of names of only the active users. You can chain .filter() and .map().

Example:
[{name: 'Alice', active: true}, {name: 'Bob', active: false}] -> ["Alice"]`,
    starterCode: `/**
 * Return names of active users.
 * 
 * @param {{name: string, active: boolean}[]} users
 * @return {string[]}
 */
const solve = (users) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ name: 'Alice', active: true }, { name: 'Bob', active: false }]], expected: ['Alice'] },
      { input: [[{ name: 'C', active: false }]], expected: [] },
    ],
  },
  {
    id: 'short-circuit',
    title: '11. Conditional Defaults',
    description: `Sometimes data from an API is incomplete. Map over the products; if 'imageUrl' is missing (null or undefined), use "default.jpg". Use the logical OR (||) or nullish coalescing (??) operator.

Example:
[{ name: 'Product A', imageUrl: null }] -> [{ name: 'Product A', imageUrl: 'default.jpg' }]`,
    starterCode: `/**
 * Map products. If imageUrl is missing, set it to "default.jpg".
 * 
 * @param {{name: string, imageUrl?: string}[]} products
 * @return {object[]}
 */
const solve = (products) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ name: 'A', imageUrl: 'a.jpg' }, { name: 'B' }]], expected: [{ name: 'A', imageUrl: 'a.jpg' }, { name: 'B', imageUrl: 'default.jpg' }] },
      { input: [[{ name: 'C', imageUrl: null }]], expected: [{ name: 'C', imageUrl: 'default.jpg' }] },
    ],
  },
  {
    id: 'conditional-classes',
    title: '12. Conditional Class Names',
    description: `Dynamically generating CSS class strings is frequent in React. Given a 'baseClass' and an object of conditions (where keys are class names and values are booleans), return a single space-separated string.

Example:
('btn', { 'btn-primary': true, 'disabled': false }) -> "btn btn-primary"`,
    starterCode: `/**
 * Generate a class string. Include keys from 'conditions' where the value is true.
 * 
 * @param {string} baseClass
 * @param {object} conditions
 * @return {string}
 */
const solve = (baseClass, conditions) => {
  // Your code here
  
};`,
    testCases: [
      { input: ['btn', { 'btn-primary': true, 'disabled': false }], expected: 'btn btn-primary' },
      { input: ['card', { 'shadow': true, 'rounded': true }], expected: 'card shadow rounded' },
    ],
  },
  {
    id: 'search-filter',
    title: '13. Search Filter',
    description: `Implement a client-side search feature. Filter the items array to include only those whose 'name' includes the 'query' string (case-insensitive).

Example:
([{name: 'Apple'}, {name: 'Banana'}], 'app') -> [{name: 'Apple'}]`,
    starterCode: `/**
 * Filter items where name matches query (case-insensitive).
 * 
 * @param {{name: string}[]} items
 * @param {string} query
 * @return {object[]}
 */
const solve = (items, query) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ name: 'Apple' }, { name: 'Banana' }, { name: 'Grape' }], 'ap'], expected: [{ name: 'Apple' }, { name: 'Grape' }] },
      { input: [[{ name: 'React' }, { name: 'Vue' }], 'angular'], expected: [] },
    ],
  },
  {
    id: 'reduce-sum',
    title: '14. Aggregation (Reduce)',
    description: `Calculate the total price of a shopping cart using .reduce(). Each item has a 'price' and 'qty'. The reducer accumulator should track the running total.

Example:
[{price: 10, qty: 2}, {price: 5, qty: 1}] -> 25`,
    starterCode: `/**
 * Calculate total cart price.
 * 
 * @param {{price: number, qty: number}[]} cart
 * @return {number}
 */
const solve = (cart) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ price: 10, qty: 2 }, { price: 5, qty: 1 }]], expected: 25 },
      { input: [[{ price: 100, qty: 1 }]], expected: 100 },
      { input: [[]], expected: 0 },
    ],
  },
  {
    id: 'reduce-lookup',
    title: '15. State Normalization',
    description: `Optimizing state often involves converting an array into an object (a lookup table) for instant O(1) access by ID. Use .reduce() to transform the array into an object where keys are IDs.

Example:
[{id: 1, name: 'Alice'}] -> { 1: {id: 1, name: 'Alice'} }`,
    starterCode: `/**
 * Convert array to an object keyed by id.
 * 
 * @param {{id: number, name: string}[]} users
 * @return {object}
 */
const solve = (users) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ id: 1, name: 'A' }, { id: 2, name: 'B' }]], expected: { 1: { id: 1, name: 'A' }, 2: { id: 2, name: 'B' } } },
      { input: [[{ id: 99, name: 'Z' }]], expected: { 99: { id: 99, name: 'Z' } } },
    ],
  },
  {
    id: 'group-by',
    title: '16. Grouping Data',
    description: `Group an array of objects by a specific property (e.g., 'category'). The result should be an object where keys are categories and values are arrays of items belonging to that category.

Example:
[{name: 'A', cat: 'fruit'}, {name: 'B', cat: 'veg'}] ->
{
  fruit: [{name: 'A', cat: 'fruit'}],
  veg:   [{name: 'B', cat: 'veg'}]
}`,
    starterCode: `/**
 * Group items by category.
 * 
 * @param {{name: string, category: string}[]} items
 * @return {object}
 */
const solve = (items) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ name: 'A', category: 'fruit' }, { name: 'B', category: 'veg' }, { name: 'C', category: 'fruit' }]], expected: { fruit: [{ name: 'A', category: 'fruit' }, { name: 'C', category: 'fruit' }], veg: [{ name: 'B', category: 'veg' }] } },
    ],
  },
  {
    id: 'unique-values',
    title: '17. Unique Values',
    description: `Given a list of users where each has a list of 'tags', extract all unique tags into a flat array. Use .flatMap() to combine lists and 'new Set()' to remove duplicates.

Example:
[{ tags: ['js', 'react'] }, { tags: ['react', 'css'] }] -> ['js', 'react', 'css']`,
    starterCode: `/**
 * Get all unique tags from the users.
 * 
 * @param {{tags: string[]}[]} users
 * @return {string[]}
 */
const solve = (users) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ tags: ['a', 'b'] }, { tags: ['b', 'c'] }]], expected: ['a', 'b', 'c'] },
      { input: [[{ tags: [] }]], expected: [] },
    ],
  },
  {
    id: 'intersection',
    title: '18. Array Intersection',
    description: `Find the common numbers between two arrays. This logic is useful for features like "Show items that match ALL selected filters".

Example:
([1, 2, 3], [2, 3, 4]) -> [2, 3]`,
    starterCode: `/**
 * Return elements present in both arrays.
 * 
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
const solve = (arr1, arr2) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[1, 2, 3], [2, 3, 4]], expected: [2, 3] },
      { input: [[1, 2], [3, 4]], expected: [] },
    ],
  },
  {
    id: 'deep-update',
    title: '19. Deep Immutable Update',
    description: `Update deeply nested state. Update the 'text' of a comment inside a specific post. You must copy the post array, the specific post object, the comments array, and the specific comment object.

Example:
// posts = [{id: 1, comments: [{id: 10, text: 'Old'}]}]
solve(posts, 1, 10, 'New') -> [{id: 1, comments: [{id: 10, text: 'New'}]}]`,
    requireNewReference: true,
    starterCode: `/**
 * Update a comment text inside a post without mutation.
 * 
 * @param {{id: number, comments: {id: number, text: string}[]}[]} posts
 * @param {number} postId
 * @param {number} commentId
 * @param {string} newText
 * @return {object[]}
 */
const solve = (posts, postId, commentId, newText) => {
  // Your code here
  
};`,
    testCases: [
      { input: [[{ id: 1, comments: [{ id: 101, text: 'Old' }] }], 1, 101, 'New'], expected: [{ id: 1, comments: [{ id: 101, text: 'New' }] }] },
    ],
  },
  {
    id: 'reducer-pattern',
    title: '20. The Reducer Pattern',
    description: `Implement a Redux-style reducer. Given a 'state' (array of todos) and an 'action' {type, payload}, handle "ADD_TODO" and "REMOVE_TODO". Return the new state array.

Example:
(state, { type: 'ADD_TODO', payload: { id: 1, text: 'Hi' } }) -> [{ id: 1, text: 'Hi' }]`,
    requireNewReference: true,
    starterCode: `/**
 * Reducer function to handle state updates.
 * Action structure: { type: 'ADD_TODO', payload: {id, text} } 
 * or { type: 'REMOVE_TODO', payload: id }
 * 
 * @param {object[]} state
 * @param {object} action
 * @return {object[]}
 */
const solve = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      // Return new state with added item
      return []; 
    case 'REMOVE_TODO':
       // Return new state with removed item
      return [];
    default:
      return state;
  }
};`,
    testCases: [
      { input: [[], { type: 'ADD_TODO', payload: { id: 1, text: 'Hi' } }], expected: [{ id: 1, text: 'Hi' }] },
      { input: [[{ id: 1, text: 'Hi' }], { type: 'REMOVE_TODO', payload: 1 }], expected: [] },
    ],
  },
];
