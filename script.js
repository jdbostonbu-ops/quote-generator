const quotes = [ // Create an array to store quotes
    "The only limit is your mind.", // Quote 1
    "Stay hungry, stay foolish.", // Quote 2
    "Dream big and dare to fail.", // Quote 3
    "Do something today that your future self will thank you for.", // Quote 4
    "Success is not final, failure is not fatal.", // Quote 5
    "Believe you can and you're halfway there.", // Quote 6
    "Hard work beats talent when talent doesn’t work hard.", // Quote 7
    "Don’t watch the clock; do what it does. Keep going." // Quote 8
];

const quoteDisplay = document.getElementById('quoteDisplay'); // Get the paragraph where quotes appear
const newQuoteBtn = document.getElementById('newQuoteBtn'); // Get the New Quote button
const saveQuoteBtn = document.getElementById('saveQuoteBtn'); // Get the Save Quote button
const savedQuotesList = document.getElementById('savedQuotes'); // Get the unordered list for saved quotes

let currentQuote = ""; // Variable to store the currently displayed quote

newQuoteBtn.addEventListener('click', function() { // Add click event listener to New Quote button
    const randomIndex = Math.floor(Math.random() * quotes.length); // Generate a random index from the quotes array
    currentQuote = quotes[randomIndex]; // Store the selected quote in currentQuote
    quoteDisplay.textContent = currentQuote; // Display the selected quote on the page
});

saveQuoteBtn.addEventListener('click', function() { // Add click event listener to Save Quote button
    if (currentQuote !== "") { // Check if a quote is currently displayed
        const li = document.createElement('li'); // Create a new list item element
        li.textContent = currentQuote; // Set the list item's text to the current quote
        savedQuotesList.appendChild(li); // Add the list item to the unordered list
    }
});