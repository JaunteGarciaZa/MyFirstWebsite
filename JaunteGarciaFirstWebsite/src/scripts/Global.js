const brandName = "JG";
let LogoElement = document.querySelectorAll(".logo-text");
LogoElement.forEach(element => {
    element.textContent = brandName;    
});
console.log("Brand name set to: " + brandName);

let logedIn = false;
let LoginButton = document.getElementById("login");
 
LoginButton.addEventListener("click", function() {
    logedIn = !logedIn;
    if(logedIn) {
        LoginButton.textContent = "Logout";
    } else {
        LoginButton.textContent = "Login";
    }   
    console.log("Login state changed: " + logedIn);
});


const cards = [
    {
        id: 1,
        title: "Java",
        tag: "Since 2025",
        description: "Object-oriented programs, from console apps to a JavaFX desktop timer.",
        ready: true,
        link: "https://github.com/JaunteGarciaZa/JAVA-Pomodoro-timer"
    },
    {
        id: 2,
        title: "Web",
        tag: "Since 2026",
        description: "HTML, Tailwind CSS and JavaScript, starting with this page.",
        ready: true,
        link: "https://github.com/JaunteGarciaZa/MyFirstWebsite"
    },
    {
        id: 3,
        title: "Mobile",
        tag: "Next up",
        description: "Taking what I know about the web to apps on the phone.",
        ready: false
    }
];


const cardHTML = cards.map(card => `
    <div class="bg-slate-800 rounded-lg overflow-hidden border-2 border-slate-700 p-4 text-center hover:rotate-2 transition-transform ease-in-out">
        <h3 class="text-xl font-bold mb-2 text-white">${card.title}</h3>
        <p class="text-slate-300 text-sm mb-4">${card.description}</p>
        <p class="font-bold text-blue-400 mb-4">${card.tag}</p>
        ${card.ready
            ? `<a href="${card.link}" class="inline-block bg-blue-500 hover:bg-blue-800 text-white py-2 px-4 rounded-full transition-colors">See projects</a>`
            : `<button disabled class="bg-gray-500 cursor-not-allowed text-white py-2 px-4 rounded-full">Coming soon</button>`}
    </div>
`).join('');


document.getElementById('services-container').innerHTML = cardHTML;


// The page has no server, so the form thanks the visitor instead of sending.
let contactForm = document.getElementById("contact-form");
let formNote = document.getElementById("form-note");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    formNote.textContent = "Thanks! This form is a demo, so find me on GitHub instead.";
    formNote.hidden = false;
    contactForm.reset();
});
