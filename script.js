const facts = [
    "A group of flamingos is called a 'flamboyance'.",
    "Octopuses have three hearts and blue blood.",
    "Bananas are berries, but strawberries aren't.",
    "A day on Venus is longer than its year.",
    "Sharks have been around longer than trees.",
    "The shortest war in history lasted only 38-45 minutes.",
    "A single cloud can weigh more than a million pounds.",
    "Wombat poop is cube-shaped.",
    "The human brain uses about 20% of the body's total energy.",
    "Cleopatra lived closer in time to the Moon landing than to the construction of the Great Pyramid."
];

const generateBtn = document.getElementById('generateBtn');
const factDisplay = document.getElementById('factDisplay');

generateBtn.addEventListener('click', () => {
    const randomIndex = Math.floor(Math.random() * facts.length);
    factDisplay.textContent = facts[randomIndex];
    factDisplay.style.opacity = '1';
});