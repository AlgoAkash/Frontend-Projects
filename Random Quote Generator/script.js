// List of quotes
const quotes = [
    { quote: "The greatest glory in living lies not in never falling, but in rising every time we fall.", author: "Nelson Mandela" },
    { quuote: "Make it work, make it right, make it fast", author: "Kent Beck" },
    { quote: "You have to put the mind into what you want", author: "XXXTENTACION" },
    { quote: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
    { quote: "The way to get started is to quit talking and begin doing.", author: "Walt Disney" },
    { quote: "Don't let yesterday take up too much of today.", author: "Will Rogers" },
    { quote: "Your time is limited, so don't waste it living someone else's life.", author: "Steve Jobs" },
    { quote: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
    { quote: "Follow your dreams, and know that even though you have lost, you have guardian angels watching over you.", author: "XXXTENTACION" },
    { quote: "We cannot solve problems with the kind of thinking we employed when we came up with them.", author: "Albert Einstein" },
    { quote: "When you change your thoughts, remember to also change your world", author: "Norman Vincent Peale" }



];

// DOM elements
const quoteEl = document.getElementById('quote');
const authorEl = document.getElementById('author');
const buttonEl = document.getElementById('new-quote');

// Function to update the quote
function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selectedQuote = quotes[randomIndex];

    // Trigger animations before updating content
    quoteEl.classList.remove('fade');
    authorEl.classList.remove('fade');

    setTimeout(() => {
        quoteEl.textContent = `"${selectedQuote.quote}"`;
        authorEl.textContent = `- ${selectedQuote.author}`;
        quoteEl.classList.add('fade');
        authorEl.classList.add('fade');
    }, 100); // Short delay for smooth effect
}

// Event listener for the button
buttonEl.addEventListener('click', generateQuote);

// Initialize AOS library
AOS.init({
    duration: 1000, // Animation duration
    easing: 'ease-in-out',
    once: false, // Repeats on every trigger
});
