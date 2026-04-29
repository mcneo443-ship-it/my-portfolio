
const counterElement = document.querySelector ('.counter');
const targetValue = parseInt(counterElement.getAttribute('data-target'));
let currentValue = 0;
const speed = 50; // Milliseconds between increment

// Function to run the counting animation
function startCounting() {
    const interval = setInterval(() => {
        currentValue++;
        counterElement.innerText = currentValue;

        if(currentValue === targetValue) {
            clearInterval(interval);
        }
    }, speed);
}

// Observer to detect when element is visible
const observers = new IntersectionObserver((entries) =>{
    entries.forEach(entry =>{
        if (entry.isIntersecting) {
            startCounting();
            // Stop observing after it starts to prevent re-triggering
            observers.unobserve(entry.target);
        }
    });
}, {threshold: 0.5}); // Starts when 50% visible
observers.observe(counterElement);







