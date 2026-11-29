// DAILY CHALLENGE — OBJECTS: PASS BY VALUE & REFERENCE
// ---------------------------------------------------
// Strategy:
// 1. Read and display every fruit with forEach().
// 2. Copy the string "John" into a new variable, then reassign the original.
// 3. Assign groceries to shopping, then change properties of groceries.
// 4. Compare the results to see how primitives and objects behave.

// The exact starting data from the exercise.
let client = "John";

const groceries = {
    fruits: ["pear", "apple", "banana"],
    vegetables: ["tomatoes", "cucumber", "salad"],
    totalPrice: "20$",
    other: {
        paid: true,
        meansOfPayment: ["cash", "creditCard"]
    }
};

// Displays output in the browser page, while still printing to the console.
// The document check also lets the downloaded .js file run in Node.js.
function report(message) {
    console.log(message);
    if (typeof document !== "undefined") {
        const resultBox = document.getElementById("results");
        if (resultBox) resultBox.textContent += message + "\n";
    }
}

// EXERCISE 1: ARROW FUNCTION + forEach()
// forEach() visits all three elements; it doesn't create a new array.
const displayGroceries = () => {
    groceries.fruits.forEach(fruit => {
        // The instructions specifically ask to console.log each fruit.
        report(fruit);
    });
};

// EXERCISE 2: PRIMITIVE VALUE VS OBJECT REFERENCE
const cloneGroceries = () => {
    // 'client' contains a primitive string.
    // Assigning it to 'user' copies the string's value ("John").
    let user = client;

    // Reassignment changes only 'client', not the independent 'user'.
    client = "Betty";
    report(`user = ${user}`);      // John
    report(`client = ${client}`);  // Betty

    // 'groceries' is an object. The assignment below does NOT clone it!
    // 'shopping' and 'groceries' point to the SAME object in memory.
    let shopping = groceries;

    // Change a top-level property of the shared object.
    groceries.totalPrice = "35$";
    report(`groceries.totalPrice = ${groceries.totalPrice}`); // 35$
    report(`shopping.totalPrice = ${shopping.totalPrice}`);   // 35$

    // The nested object is shared too, so this is visible via shopping.
    groceries.other.paid = false;
    report(`groceries.other.paid = ${groceries.other.paid}`); // false
    report(`shopping.other.paid = ${shopping.other.paid}`);   // false

    // === checks whether both variables point at the SAME object.
    report(`shopping === groceries: ${shopping === groceries}`); // true
};

// Reset the values before each run, so pressing "Run again" demonstrates
// the exact same experiment, without leftover changes from a previous run.
function resetStartingData() {
    client = "John";
    groceries.totalPrice = "20$";
    groceries.other.paid = true;
}

function runChallenge() {
    resetStartingData();
    if (typeof document !== "undefined") {
        const resultBox = document.getElementById("results");
        if (resultBox) resultBox.textContent = "";
    }
    report("1. The three fruits:");
    displayGroceries();
    report("\n2. Copying a string vs sharing an object:");
    cloneGroceries(); // Required invocation of the exercise.
}

// In Chrome, run immediately and allow the user to rerun from the button.
// In Node.js, run once; Node does not have a document object.
if (typeof document !== "undefined") {
    document.getElementById("run-button").addEventListener("click", runChallenge);
    runChallenge();
} else {
    runChallenge();
}
