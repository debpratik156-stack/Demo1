// JSOdyssey Curriculum: Chapters, Lessons, Quizzes, and Challenges

window.COURSES = [
    {
        chapterId: "ch1",
        chapterNum: "Chapter 1",
        chapterTitle: "JavaScript Basics",
        lessons: [
            {
                lessonId: "l1_1",
                title: "Introduction to Variables",
                breadcrumb: "Chapter 1 • Lesson 1",
                xpReward: 25,
                content: `
                    <p>In JavaScript, <strong>variables</strong> are containers for storing data values. Think of them as labeled boxes where you can store values (like numbers, text, or objects) and retrieve or modify them later.</p>
                    
                    <h4>Declaring Variables</h4>
                    <p>JavaScript provides three main keywords to declare variables:</p>
                    <ul>
                        <li><code>let</code>: Declares block-scoped variables that <strong>can</strong> be reassigned.</li>
                        <li><code>const</code>: Declares block-scoped variables that <strong>cannot</strong> be reassigned. They represent constants.</li>
                        <li><code>var</code>: The older way to declare variables. It is function-scoped and generally avoided in modern JavaScript due to scoping quirks.</li>
                    </ul>

                    <h4>Assignment and Syntax</h4>
                    <p>We use the single equal sign (<code>=</code>) to assign values to variables. Let's see an example in action:</p>
                `,
                codeExample: {
                    title: "declaring-variables.js",
                    code: `// Declare a constant (reassignment will fail)
const name = "Aria";

// Declare a mutable variable using let
let level = 1;
console.log("Original Level:", level);

// Reassigning level
level = level + 1;
console.log("Welcome back,", name);
console.log("Current Level:", level);`
                },
                quiz: {
                    question: "Which keyword is used to declare a variable whose value should never be reassigned?",
                    options: [
                        "var",
                        "let",
                        "const",
                        "def"
                    ],
                    correctAnswer: 2,
                    explanation: "The const keyword creates a read-only reference to a value. It cannot be reassigned after declaration."
                }
            },
            {
                lessonId: "l1_2",
                title: "Data Types in JS",
                breadcrumb: "Chapter 1 • Lesson 2",
                xpReward: 25,
                content: `
                    <p>JavaScript is dynamically typed, meaning variables can hold different data types over time. JavaScript has <strong>Primitives</strong> (stored directly by value) and <strong>Objects</strong> (stored as references).</p>
                    
                    <h4>Primitive Data Types</h4>
                    <ul>
                        <li><strong>String</strong>: Textual data enclosed in quotes. e.g., <code>"Hello"</code> or <code>'World'</code>.</li>
                        <li><strong>Number</strong>: Represents both integers and floating-point values. e.g., <code>42</code> or <code>9.99</code>.</li>
                        <li><strong>Boolean</strong>: Logical values, either <code>true</code> or <code>false</code>.</li>
                        <li><strong>Null</strong>: Represents an intentional absence of value.</li>
                        <li><strong>Undefined</strong>: Value of a variable that has been declared but not assigned.</li>
                        <li><strong>BigInt</strong>: Integers of arbitrary precision (e.g., <code>9007199254740991n</code>).</li>
                        <li><strong>Symbol</strong>: Unique and immutable identifier.</li>
                    </ul>

                    <h4>The typeof Operator</h4>
                    <p>You can check the data type of a value using the <code>typeof</code> operator.</p>
                `,
                codeExample: {
                    title: "data-types.js",
                    code: `let text = "Learn JavaScript";
let score = 95;
let isPassed = true;
let userProfile = null;
let emptyVar;

console.log("text type:", typeof text);         // "string"
console.log("score type:", typeof score);       // "number"
console.log("isPassed type:", typeof isPassed);   // "boolean"
console.log("emptyVar type:", typeof emptyVar);   // "undefined"
console.log("userProfile type:", typeof userProfile); // "object" (historic JS bug!)`
                },
                quiz: {
                    question: "Which of the following is NOT a primitive data type in JavaScript?",
                    options: [
                        "Boolean",
                        "String",
                        "Object",
                        "Undefined"
                    ],
                    correctAnswer: 2,
                    explanation: "Object is a reference type (complex data structure). Boolean, String, and Undefined are primitive types."
                }
            },
            {
                lessonId: "l1_3",
                title: "Operators in JS",
                breadcrumb: "Chapter 1 • Lesson 3",
                xpReward: 25,
                content: `
                    <p>Operators perform operations on variables and values. JavaScript includes arithmetic, assignment, comparison, logical, and conditional operators.</p>
                    
                    <h4>Core Operators</h4>
                    <ul>
                        <li><strong>Arithmetic</strong>: <code>+</code> (add), <code>-</code> (subtract), <code>*</code> (multiply), <code>/</code> (divide), <code>%</code> (modulo / remainder), and <code>**</code> (exponentiation).</li>
                        <li><strong>Assignment</strong>: <code>=</code>, <code>+=</code>, <code>-=</code>, <code>*=</code>, <code>/=</code>. e.g., <code>x += 5</code> is shorthand for <code>x = x + 5</code>.</li>
                        <li><strong>Comparison</strong>: <code>===</code> (strict equal), <code>!==</code> (strict not equal), <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code>, <code>&lt;=</code>.</li>
                        <li><strong>Logical</strong>: <code>&&</code> (AND), <code>||</code> (OR), <code>!</code> (NOT).</li>
                        <li><strong>Ternary (Conditional)</strong>: Shortened representation of an if-else choice: <code>condition ? valueIfTrue : valueIfFalse</code>.</li>
                    </ul>
                `,
                codeExample: {
                    title: "operators.js",
                    code: `let x = 10;
let y = 3;

console.log("Exponent (10^3):", x ** y); // 1000
console.log("Modulo (10 % 3):", x % y);   // 1 (remainder)

// Ternary expression
let age = 20;
let canVote = (age >= 18) ? "Yes, eligible!" : "No, too young.";
console.log("Can vote?", canVote);`
                },
                quiz: {
                    question: "What is the value of canRide: let canRide = 5 > 8 ? 'yes' : 'no';",
                    options: [
                        "yes",
                        "no",
                        "true",
                        "undefined"
                    ],
                    correctAnswer: 1,
                    explanation: "Since 5 > 8 is false, the ternary operator evaluates the second expression after the colon, which is 'no'."
                }
            },
            {
                lessonId: "l1_4",
                title: "Operators & Math Functions",
                breadcrumb: "Chapter 1 • Lesson 4",
                xpReward: 30,
                content: `
                    <p>While basic math operations can be performed using standard arithmetic operators, advanced mathematical actions require JavaScript's built-in <strong>Math</strong> object.</p>
                    
                    <h4>Built-in Math Object Methods</h4>
                    <ul>
                        <li><code>Math.floor(x)</code>: Rounds <strong>down</strong> to the nearest integer.</li>
                        <li><code>Math.ceil(x)</code>: Rounds <strong>up</strong> to the nearest integer.</li>
                        <li><code>Math.round(x)</code>: Rounds to the nearest integer.</li>
                        <li><code>Math.random()</code>: Generates a random decimal number between <code>0</code> (inclusive) and <code>1</code> (exclusive).</li>
                        <li><code>Math.max(a, b, c...)</code> / <code>Math.min(...)</code>: Finds the maximum or minimum number.</li>
                        <li><code>Math.sqrt(x)</code>: Calculates the square root of a number.</li>
                        <li><code>Math.pow(base, exponent)</code>: Calculates base to the power of exponent (equivalent to <code>base ** exponent</code>).</li>
                    </ul>
                `,
                codeExample: {
                    title: "math-functions.js",
                    code: `console.log("Square Root of 64:", Math.sqrt(64));
console.log("Floor 5.95:", Math.floor(5.95)); // 5
console.log("Ceil 5.01:", Math.ceil(5.01));   // 6
console.log("Round 5.5:", Math.round(5.5));   // 6
console.log("Max value:", Math.max(12, 45, 8, 99, 2)); // 99

// Generate random integer between 1 and 10 (very common utility)
let randomInt = Math.floor(Math.random() * 10) + 1;
console.log("Random number (1-10):", randomInt);`
                },
                quiz: {
                    question: "Which Math function rounds a decimal value up to the next highest integer?",
                    options: [
                        "Math.floor()",
                        "Math.ceil()",
                        "Math.round()",
                        "Math.abs()"
                    ],
                    correctAnswer: 1,
                    explanation: "Math.ceil() (ceiling) rounds a number up to the next highest integer."
                }
            }
        ]
    },
    {
        chapterId: "ch2",
        chapterNum: "Chapter 2",
        chapterTitle: "Control Flow",
        lessons: [
            {
                lessonId: "l2_1",
                title: "Conditional Decisions",
                breadcrumb: "Chapter 2 • Lesson 1",
                xpReward: 30,
                content: `
                    <p>Conditionals allow your code to make choices and branch paths depending on whether expressions evaluate to true or false.</p>
                    
                    <h4>If / Else Statements</h4>
                    <p>The core block of conditionals in JavaScript is the <code>if</code>, <code>else if</code>, and <code>else</code> statements. They execute code blocks strictly when their condition is truthy.</p>
                    
                    <h4>Logical Operators</h4>
                    <p>Combine multiple logical expressions using:</p>
                    <ul>
                        <li><code>&&</code> (Logical AND): True if <strong>both</strong> statements are true.</li>
                        <li><code>||</code> (Logical OR): True if <strong>at least one</strong> statement is true.</li>
                        <li><code>!</code> (Logical NOT): Reverses the logical state.</li>
                    </ul>
                `,
                codeExample: {
                    title: "conditionals.js",
                    code: `let temperature = 25;
let isRaining = false;

if (temperature > 30 && !isRaining) {
    console.log("It's a hot, dry day. Perfect for swimming!");
} else if (temperature >= 18 && temperature <= 30) {
    console.log("The temperature is mild and pleasant.");
} else {
    console.log("It's cold or raining outside.");
}`
                },
                quiz: {
                    question: "Which operator represents the logical 'OR' in JavaScript?",
                    options: [
                        "&&",
                        "||",
                        "!",
                        "|"
                    ],
                    correctAnswer: 1,
                    explanation: "The double pipe character || represents the logical OR operator."
                }
            },
            {
                lessonId: "l2_2",
                title: "Loops (For & While)",
                breadcrumb: "Chapter 2 • Lesson 2",
                xpReward: 30,
                content: `
                    <p>Loops repeat code statements multiple times. This is incredibly helpful when dealing with collections of items, running timers, or counting.</p>
                    
                    <h4>For Loops</h4>
                    <p>A standard <code>for</code> loop repeats code for a specified count, tracking the iterator index:</p>
                    <pre><code>for (initialization; condition; increment) { ... }</code></pre>
                    
                    <h4>While Loops</h4>
                    <p>A <code>while</code> loop runs continuously as long as a specified condition remains true. Be careful to avoid infinite loops by updating variables within the block!</p>
                `,
                codeExample: {
                    title: "loops.js",
                    code: `console.log("--- Standard For Loop ---");
for (let i = 1; i <= 3; i++) {
    console.log("For iteration:", i);
}

console.log("--- While Loop ---");
let count = 3;
while (count > 0) {
    console.log("Countdown:", count);
    count--;
}
console.log("Blast off!");`
                },
                quiz: {
                    question: "What keyword is used to skip the current iteration of a loop and jump to the next one?",
                    options: [
                        "break",
                        "continue",
                        "exit",
                        "skip"
                    ],
                    correctAnswer: 1,
                    explanation: "The continue statement terminates execution of statements in the current iteration of the loop, and continues to the next iteration."
                }
            },
            {
                lessonId: "l2_3",
                title: "Loops & Pattern Generation",
                breadcrumb: "Chapter 2 • Lesson 3",
                xpReward: 35,
                content: `
                    <p>A great way to develop logical programming skills is by using <strong>nested loops</strong> (a loop running inside another loop) to draw geometric shapes or console ASCII patterns.</p>
                    
                    <h4>Nested Loop Traversal</h4>
                    <p>In a nested loop, the inner loop executes fully for <strong>every single iteration</strong> of the outer loop. This is useful for grid coordinates (x, y) or matrix scanning.</p>
                    
                    <h4>Drawing Patterns</h4>
                    <p>By adjusting loop boundaries, we can construct triangles, grids, and pyramids string-by-string:</p>
                `,
                codeExample: {
                    title: "nested-patterns.js",
                    code: `// Generate a right-angled triangle pattern of stars (*)
let rows = 5;
console.log("--- Star Triangle Pattern ---");
for (let i = 1; i <= rows; i++) {
    let line = "";
    for (let j = 1; j <= i; j++) {
        line += "*";
    }
    console.log(line);
}

// Generate a sequential number pyramid pattern
let numRows = 4;
console.log("--- Number Pyramid Pattern ---");
for (let i = 1; i <= numRows; i++) {
    let line = "";
    for (let j = 1; j <= i; j++) {
        line += j + " ";
    }
    console.log(line);
}`
                },
                quiz: {
                    question: "If an outer loop runs 4 times and its inner loop runs 5 times for each outer loop step, how many times will the inner loop's statement block run in total?",
                    options: [
                        "9 times",
                        "20 times",
                        "5 times",
                        "16 times"
                    ],
                    correctAnswer: 1,
                    explanation: "The inner loop runs 5 times for each of the 4 outer loop steps. 4 * 5 = 20 total executions."
                }
            }
        ]
    },
    {
        chapterId: "ch3",
        chapterNum: "Chapter 3",
        chapterTitle: "Functions",
        lessons: [
            {
                lessonId: "l3_1",
                title: "Declaring & Invoking Functions",
                breadcrumb: "Chapter 3 • Lesson 1",
                xpReward: 35,
                content: `
                    <p>Functions are reusable blocks of code designed to perform a particular task. They help keep code DRY (Don't Repeat Yourself) by organizing operations into named modules.</p>
                    
                    <h4>Function Declarations vs Arrow Functions</h4>
                    <p>You can define functions using the traditional <code>function</code> statement, or using ES6 <strong>arrow functions</strong> which are shorter and cleaner:</p>
                    <ul>
                        <li>Standard: <code>function add(a, b) { return a + b; }</code></li>
                        <li>Arrow: <code>const add = (a, b) => a + b;</code> (implicit return if omitted brackets).</li>
                    </ul>

                    <h4>Parameters and Return Values</h4>
                    <p>Parameters receive input values when a function is called (invoked). The <code>return</code> statement sends a result back to the caller and stops executing the function.</p>
                `,
                codeExample: {
                    title: "functions.js",
                    code: `// Traditional function
function calculateSquare(number) {
    return number * number;
}

// Arrow function (implicit return)
const multiply = (a, b) => a * b;

let resultSquare = calculateSquare(5);
let resultProduct = multiply(4, 6);

console.log("Square of 5:", resultSquare);
console.log("Product of 4 and 6:", resultProduct);`
                },
                quiz: {
                    question: "What does a JavaScript function return by default if it does not contain a 'return' statement?",
                    options: [
                        "null",
                        "undefined",
                        "0",
                        "false"
                    ],
                    correctAnswer: 1,
                    explanation: "If a function does not specify a return value, JavaScript implicitly returns undefined."
                }
            }
        ]
    },
    {
        chapterId: "ch4",
        chapterNum: "Chapter 4",
        chapterTitle: "Data Structures",
        lessons: [
            {
                lessonId: "l4_1",
                title: "Working with Arrays",
                breadcrumb: "Chapter 4 • Lesson 1",
                xpReward: 35,
                content: `
                    <p>Arrays are ordered lists that can store multiple data values under a single variable. They are zero-indexed, meaning the first element is at index <code>0</code>.</p>
                    
                    <h4>Common Array Methods</h4>
                    <ul>
                        <li><code>.push(val)</code>: Adds an element to the end of the array.</li>
                        <li><code>.pop()</code>: Removes and returns the last element.</li>
                        <li><code>.length</code>: Property that returns the total count of elements.</li>
                        <li><code>.indexOf(val)</code>: Finds the index of a value.</li>
                    </ul>
                `,
                codeExample: {
                    title: "arrays.js",
                    code: `let fruits = ["Apple", "Banana", "Cherry"];
console.log("First Fruit:", fruits[0]);

// Add a fruit
fruits.push("Date");
console.log("After push:", fruits);

// Remove the last item
let popped = fruits.pop();
console.log("Removed Fruit:", popped);
console.log("Array length is now:", fruits.length);`
                },
                quiz: {
                    question: "How do you access the second element in an array named 'colors'?",
                    options: [
                        "colors[2]",
                        "colors[1]",
                        "colors.second",
                        "colors(1)"
                    ],
                    correctAnswer: 1,
                    explanation: "Arrays are zero-indexed. The first element is colors[0], and the second is colors[1]."
                }
            },
            {
                lessonId: "l4_2",
                title: "Objects & Key-Value Pairs",
                breadcrumb: "Chapter 4 • Lesson 2",
                xpReward: 35,
                content: `
                    <p>Objects are collection containers storing properties as unordered <strong>key-value pairs</strong>. They are ideal for representing structured entity models (like a user, a car, or a product).</p>
                    
                    <h4>Accessing Properties</h4>
                    <p>You can access properties in objects using two main approaches:</p>
                    <ul>
                        <li><strong>Dot notation</strong>: <code>object.key</code> (recommended for standard keys).</li>
                        <li><strong>Bracket notation</strong>: <code>object["key"]</code> (required when keys contain spaces or are stored in variables).</li>
                    </ul>
                `,
                codeExample: {
                    title: "objects.js",
                    code: `let student = {
    name: "Leo",
    age: 21,
    skills: ["HTML", "JavaScript"],
    isEnrolled: true
};

// Reading property values
console.log("Student Name:", student.name);
console.log("Skill at index 1:", student.skills[1]);

// Modifying and adding properties
student.age = 22;
student.grade = "A";
console.log("Updated Age & Grade:", student.age, student.grade);`
                },
                quiz: {
                    question: "Which of the following is bracket notation for reading the key 'isOnline' from a 'user' object?",
                    options: [
                        "user.isOnline",
                        "user['isOnline']",
                        "user(isOnline)",
                        "user.get('isOnline')"
                    ],
                    correctAnswer: 1,
                    explanation: "Bracket notation wraps the key as a string literal in square brackets, user['isOnline']."
                }
            }
        ]
    },
    {
        chapterId: "ch5",
        chapterNum: "Chapter 5",
        chapterTitle: "DOM Manipulation",
        lessons: [
            {
                lessonId: "l5_1",
                title: "Interacting with the DOM Tree",
                breadcrumb: "Chapter 5 • Lesson 1",
                xpReward: 40,
                content: `
                    <p>The <strong>DOM (Document Object Model)</strong> is the API interface representing web page HTML structures. JavaScript can modify the DOM dynamically to change tags, contents, and attributes in response to actions.</p>
                    
                    <h4>Selecting Elements</h4>
                    <ul>
                        <li><code>document.getElementById("id")</code>: Targets elements by unique ID attribute.</li>
                        <li><code>document.querySelector(".class")</code>: Targets elements using modern CSS selectors (classes, attributes, tags).</li>
                    </ul>

                    <h4>Changing Values</h4>
                    <p>Use properties like <code>.textContent</code> (to change text node content) or <code>.innerHTML</code> (to change HTML contents) or <code>.style.property</code> (to change styles directly).</p>
                `,
                codeExample: {
                    title: "dom-selectors.js",
                    code: `// Note: In an actual browser, this modifies DOM nodes
// Select elements
let titleElement = { textContent: "Initial Title" }; // mock element
console.log("Current Title Text:", titleElement.textContent);

// Modify element values
titleElement.textContent = "Welcome to JSOdyssey DOM!";
console.log("Updated Title Text:", titleElement.textContent);`
                },
                quiz: {
                    question: "Which method is the most flexible selector, allowing you to select elements using CSS syntax like class names (.class) and tags?",
                    options: [
                        "document.getElementById",
                        "document.getElementsByTagName",
                        "document.querySelector",
                        "document.write"
                    ],
                    correctAnswer: 2,
                    explanation: "querySelector lets you query elements using full CSS selector syntax."
                }
            },
            {
                lessonId: "l5_2",
                title: "Handling Event Listeners",
                breadcrumb: "Chapter 5 • Lesson 2",
                xpReward: 40,
                content: `
                    <p>Events are interactions happening in the browser that JavaScript can listen and respond to, such as clicks, hover, keyboard presses, or page loads.</p>
                    
                    <h4>Adding Event Handlers</h4>
                    <p>We bind event callbacks using the <code>addEventListener</code> method:</p>
                    <pre><code>element.addEventListener("event_type", callbackFunction);</code></pre>
                `,
                codeExample: {
                    title: "events.js",
                    code: `// Mocking a button element event trigger
let buttonMock = {
    addEventListener: function(event, callback) {
        console.log("Listener registered for:", event);
        this.onClickTrigger = callback;
    },
    click: function() {
        if (this.onClickTrigger) {
            this.onClickTrigger({ type: "click", target: "button" });
        }
    }
};

// Register event handler
buttonMock.addEventListener("click", (event) => {
    console.log("Button clicked! Event details:", event.target);
});

// Simulate a user click
buttonMock.click();`
                },
                quiz: {
                    question: "What is the correct event type string passed to addEventListener for capturing mouse clicks?",
                    options: [
                        "'onclick'",
                        "'click'",
                        "'mouseClick'",
                        "'hover'"
                    ],
                    correctAnswer: 1,
                    explanation: "The event type is specified as a clean lowercase string, e.g., 'click', 'mouseover', or 'keydown' without the 'on' prefix."
                }
            }
        ]
    }
];

window.CHALLENGES = [
    {
        id: "c1",
        name: "Sum of Two Inputs",
        difficulty: "Easy",
        difficultyClass: "difficulty-easy",
        xpReward: 50,
        description: "Write a function <code>add(a, b)</code> that takes two parameters, <code>a</code> and <code>b</code>, and returns their sum.",
        starterCode: `function add(a, b) {
    // Write your code here
    return;
}`,
        tests: [
            { args: [2, 3], expected: 5, expr: "add(2, 3)" },
            { args: [-5, 12], expected: 7, expr: "add(-5, 12)" },
            { args: [0, 0], expected: 0, expr: "add(0, 0)" }
        ]
    },
    {
        id: "c2",
        name: "Check Even or Odd",
        difficulty: "Easy",
        difficultyClass: "difficulty-easy",
        xpReward: 50,
        description: "Write a function <code>isEven(num)</code> that returns <code>true</code> if a number is even, and <code>false</code> if it is odd.",
        starterCode: `function isEven(num) {
    // Write your code here
    return;
}`,
        tests: [
            { args: [4], expected: true, expr: "isEven(4)" },
            { args: [7], expected: false, expr: "isEven(7)" },
            { args: [0], expected: true, expr: "isEven(0)" }
        ]
    },
    {
        id: "c3",
        name: "String Reverser",
        difficulty: "Medium",
        difficultyClass: "difficulty-medium",
        xpReward: 75,
        description: "Write a function <code>reverseString(str)</code> that takes a string and returns it reversed. Example: <code>reverseString('js')</code> should return <code>'sj'</code>.",
        starterCode: `function reverseString(str) {
    // Write your code here
    return;
}`,
        tests: [
            { args: ["hello"], expected: "olleh", expr: "reverseString('hello')" },
            { args: ["Code"], expected: "edoC", expr: "reverseString('Code')" },
            { args: ["a"], expected: "a", expr: "reverseString('a')" }
        ]
    },
    {
        id: "c4",
        name: "Find Maximum Element",
        difficulty: "Medium",
        difficultyClass: "difficulty-medium",
        xpReward: 75,
        description: "Write a function <code>findMax(arr)</code> that takes an array of numbers and returns the largest number in that array.",
        starterCode: `function findMax(arr) {
    // Write your code here
    return;
}`,
        tests: [
            { args: [[1, 5, 3]], expected: 5, expr: "findMax([1, 5, 3])" },
            { args: [[-10, -3, -5]], expected: -3, expr: "findMax([-10, -3, -5])" },
            { args: [[42]], expected: 42, expr: "findMax([42])" }
        ]
    },
    {
        id: "c5",
        name: "FizzBuzz Logic",
        difficulty: "Hard",
        difficultyClass: "difficulty-hard",
        xpReward: 100,
        description: "Write a function <code>fizzBuzz(num)</code>. If the number is divisible by 3, return <code>'Fizz'</code>. If divisible by 5, return <code>'Buzz'</code>. If divisible by both 3 and 5, return <code>'FizzBuzz'</code>. Otherwise, return the number as a string.",
        starterCode: `function fizzBuzz(num) {
    // Write your code here
    return;
}`,
        tests: [
            { args: [3], expected: "Fizz", expr: "fizzBuzz(3)" },
            { args: [5], expected: "Buzz", expr: "fizzBuzz(5)" },
            { args: [15], expected: "FizzBuzz", expr: "fizzBuzz(15)" },
            { args: [8], expected: "8", expr: "fizzBuzz(8)" }
        ]
    }
];

window.BADGES = [
    { id: "badge_start", icon: "🌱", name: "Odyssey Beginner", desc: "Start your learning journey by completing Chapter 1." },
    { id: "badge_quiz_master", icon: "🧠", name: "Quiz Conqueror", desc: "Get 3 quiz questions correct in a row." },
    { id: "badge_arena_victor", icon: "⚔️", name: "Arena Victor", desc: "Resolve any algorithmic coding challenge in the Arena." },
    { id: "badge_level_up", icon: "⭐", name: "Level Ascent", desc: "Gain enough XP to reach Level 2." },
    { id: "badge_visualizer", icon: "👁️", name: "Visualizer Seer", desc: "Interact with the array or scope visualizers." }
];