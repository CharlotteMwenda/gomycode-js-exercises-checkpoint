# Algorithms: Bitwise Operations, Redundant Function & Notes Distribution

## Overview
This project contains three simple **JavaScript algorithms** that demonstrate fundamental programming concepts such as **bitwise operations, higher-order functions, arrays, and object manipulation**.

The project solves the following problems:

- **Bitwise Operations** – Calculates the bitwise AND, OR, and XOR of two numbers.  
- **Redundant Function** – Demonstrates returning a function that “remembers” a given string.  
- **Notes Distribution** – Computes the distribution of valid student notes from an array of student objects.

These algorithms demonstrate how JavaScript can be used for **bit-level computations, functional programming, and data aggregation**.

---

# Problem 1: Bitwise Operations

## Description
This algorithm performs **bitwise operations** on two decimal numbers and returns the result as a decimal. It covers:

- AND (`&`)
- OR (`|`)
- XOR (`^`)

### How It Works
1. The decimal numbers are taken as input.
2. JavaScript’s **bitwise operators** perform calculations on the binary representations:
   - `&` for AND
   - `|` for OR
   - `^` for XOR
3. The result is returned in decimal form.

# Problem 2: Redundant Function

## Overview
This problem demonstrates a **higher-order function** in JavaScript. The goal is to create a function that **returns another function**, which “remembers” a specific string and always returns it when called. This is a simple example of **closures** in JavaScript.

---

## Description
The `redundant` function takes a string as input and returns a **new function**.  
When the returned function is invoked, it produces the same string that was originally passed.

- Input: a string (`str`)  
- Output: a function that returns the same string  

---

## How It Works
1. `redundant` accepts a single string argument.  
2. It returns a **function**.  
3. The returned function, when called, returns the string captured from the outer function.  
4. This uses the concept of **closure**, where the inner function “remembers” variables from its outer scope.

# Problem 3: Get Notes Distribution

## Overview
This problem focuses on **aggregating and counting valid data** in JavaScript. The goal is to create a function that calculates the **distribution of student notes**, ignoring any invalid notes. This demonstrates **array manipulation, filtering, and object construction**.

---

## Description
The `getNotesDistribution` function takes an array of student objects. Each student has a `notes` array. The function returns an object showing **how many times each valid note (1–5) appears** across all students. Notes outside the 1–5 range are ignored.

- Input: An array of student objects with a `notes` array  
- Output: An object with valid notes as keys and their counts as values  

---

## How It Works
1. Flatten all student notes into a single array.  
2. Use `filter` to remove invalid notes (anything not in 1–5).  
3. Use `reduce` to count the occurrences of each valid note.  
4. Return the resulting object showing the **distribution of notes**.

---
# Technologies Used
- **JavaScript** – implementing the algorithms
- **Node.js / Browser Console** – running the programs
- **Git** – version control
- **GitHub** – project hosting