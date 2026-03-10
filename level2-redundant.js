// Level 2: Redundant Function

function redundant(str) {
    return function() {
        return str;
    };
}

// Example usage:
const f1 = redundant("apple");
console.log(f1()); // "apple"

const f2 = redundant("pear");
console.log(f2()); // "pear"

const f3 = redundant("");
console.log(f3()); // ""