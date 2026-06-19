// ==========================================================================
// 1. THE REASON DISPENSER LOGIC
// ==========================================================================

// An array holding your unique memories. You can add as many as you want!
const reasons = [
    "The way your eyes light up completely wheneveryi view your snaps.",
    "That exact moment during our 2nd month together when I realized I was falling for you.",
    "How safe and at peace I feel every single time i am exchanging texts with you and now wish to experience it on the day i personally get to hold my hand.",
    "Your voice. It is hands-down my absolute favorite sound in the entire world.",
    "The way we can turn the most boring, normal days into an absolute adventure.",
    "How incredibly supportive you are of me, even on my toughest days.",
    "Just the simple fact that out of everyone in the world, I get to be the one who loves you."
];

// Grabbing the HTML elements so JS can talk to them
const reasonText = document.getElementById("reason-text");
const dispenserBtn = document.getElementById("dispenser-btn");

// Track the last reason shown so it doesn't repeat the exact same one twice in a row
let lastIndex = -1;

dispenserBtn.addEventListener("click", () => {
    let randomIndex;
    
    // This loop ensures she always gets a brand new message on every click
    do {
        randomIndex = Math.floor(Math.random() * reasons.length);
    } while (randomIndex === lastIndex);
    
    lastIndex = randomIndex;

    // Apply a quick fade-out visual transition effect
    reasonText.style.opacity = 0;
    
    // Wait a tiny fraction of a second (200ms) for it to fade, then change text and fade back in
    setTimeout(() => {
        reasonText.textContent = reasons[randomIndex];
        reasonText.style.opacity = 1;
        reasonText.style.transition = "opacity 0.3s ease";
    }, 200);
});


// ==========================================================================
// 2. THE RELATIONSHIP QUIZ LOGIC
// ==========================================================================

function checkAnswer(isCorrect) {
    const quizContainer = document.getElementById("quiz-container");
    const loveLetter = document.getElementById("love-letter");

    if (isCorrect) {
        // Step A: Fade out the quiz container smoothly
        quizContainer.style.opacity = 0;
        quizContainer.style.transition = "opacity 0.5s ease";
        
        // Step B: Wait for the quiz fade-out to finish, then hide it and reveal the letter
        setTimeout(() => {
            quizContainer.style.display = "none";
            
            // Unhide the letter box
            loveLetter.style.display = "block";
            loveLetter.style.opacity = 0;
            
            // Trigger the clean fade-in animation for the letter
            setTimeout(() => {
                loveLetter.style.opacity = 1;
                loveLetter.style.transition = "opacity 1s ease-in-out";
            }, 50);
            
            // Smoothly scroll her screen down right to your love letter
            loveLetter.scrollIntoView({ behavior: "smooth" });
        }, 500);

    } else {
        // If she guesses wrong, change the button text to a playful hint
        const clickedButton = event.target;
        const originalText = clickedButton.textContent;
        
        clickedButton.textContent = "Try again! 😉";
        clickedButton.style.borderColor = "#b07d72"; // Change border to soft rose
        
        // Reset the button back to normal after 1.5 seconds
        setTimeout(() => {
            clickedButton.textContent = originalText;
            clickedButton.style.borderColor = "var(--accent-gold)";
        }, 1500);
    }
}


// Replace these numbers with the exact year, month index (0 = Jan, 1 = Feb, etc.), and day you started dating
const anniversaryDate = new Date(2025, 10, 22, 11 ); // Example: Nov 16, 2025

function updateCounter() {
    const now = new Date();
    const difference = now - anniversaryDate; // Time difference in milliseconds

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    document.getElementById("live-counter").innerHTML = 
        `${days}d : ${hours}h : ${minutes}m : ${seconds}s`;
}
// Update the counter every single second
setInterval(updateCounter, 1000);

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerText = '❤️';
    
    // Randomize starting X position and animation speed
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 3 + 4 + 's'; // between 4s and 7s
    
    document.body.appendChild(heart);
    
    // Remove the heart after it drifts off screen so the browser doesn't get overloaded
    setTimeout(() => {
        heart.remove();
    }, 7000);
}
// Generate a new heart every 800 milliseconds
setInterval(createHeart, 800);


const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");

musicBtn.addEventListener("click", () => {
    if (bgMusic.paused) {
        bgMusic.play();
        bgMusic.volume = 0.4; // Keep it soft in the background
        musicBtn.textContent = "⏸️ Pause Music";
    } else {
        bgMusic.pause();
        musicBtn.textContent = "🎵 Play Our Song";
    }
});

// ==========================================================================
// 4. WELCOME OVERLAY & AUTOPLAY WORKAROUND
// ==========================================================================
const welcomeOverlay = document.getElementById("welcome-overlay");
const enterBtn = document.getElementById("enter-btn");
const music = document.getElementById("bg-music");

if (enterBtn && welcomeOverlay && music) {
    enterBtn.addEventListener("click", () => {
        // Start the music cleanly
        music.play();
        music.volume = 0.3; // Keeps Christina Perri soft and romantic in the background
        
        // Fade out the overlay screen smoothly
        welcomeOverlay.style.opacity = "0";
        welcomeOverlay.style.visibility = "hidden";
    });
}


        // 3. QUIZ MECHANICS & TYPEWRITER LETTER
        // Put your actual deep, romantic love letter inside these backticks (``)
        const myLoveLetterText = `Dear, Chubbida.....
        Seven months ago, you walked into my life, and honestly, absolutely everything changed for the better. 

Thank you for being my peace, my favorite joy, and my absolute best friend. Every single second counted on the clock above represents a memory I wouldn't trade for anything in the world. 
As time goes by, i don 't know what might happen to us but just know for as long as i still live in this pathetic world...
You 'll always be in my mind, heart, body and soul forever and ever no matter what happens. 
Here is to us, and to many, many more months ahead. ❤️

I love you honey😘

Yours affectionately, 
Love Han`;

        function checkAnswer(isCorrect) {
            const quizContainer = document.getElementById("quiz-container");
            const loveLetter = document.getElementById("love-letter");

            if (isCorrect) {
                quizContainer.style.opacity = 0;
                quizContainer.style.transition = "opacity 0.5s ease";
                
                setTimeout(() => {
                    quizContainer.style.display = "none";
                    loveLetter.style.display = "block";
                    loveLetter.scrollIntoView({ behavior: "smooth" });
                    
                    // Start the typewriter effect now that the section is visible
                    typeWriter(myLoveLetterText, 0, "typewriter-text");
                }, 500);
            } else {
                const clickedButton = event.target;
                clickedButton.textContent = "Try again! 😉";
                setTimeout(() => { clickedButton.textContent = "Wrong Answer"; }, 1500);
            }
        }

        // THE TYPEWRITER ENGINE
        function typeWriter(text, index, elementId) {
            const element = document.getElementById(elementId);
            
            if (index < text.length) {
                // Add the next letter
                element.textContent += text.charAt(index);
                
                // Randomize the typing speed slightly (between 40ms and 80ms) 
                // This makes it look like a real human is typing it out live!
                let organicSpeed = Math.random() * 40 + 40; 
                
                setTimeout(() => {
                    typeWriter(text, index + 1, elementId);
                }, organicSpeed);
            } else {
                // Once typing is completely finished, remove the blinking cursor cleanly
                element.style.borderRight = "none";
            }
        }
