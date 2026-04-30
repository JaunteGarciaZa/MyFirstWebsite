const brandName = "BG";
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
        title: "Skill 1",
        price: "$100",
        description: "Description for Skill 1",
        inStock: true
    },
    {
        id: 2,
        title: "Skill 2",
        price: "$200",
        description: "Description for Skill 2",
        inStock: false
    },
    {
        id: 3,
        title: "Skill 3",
        price: "$300",
        description: "Description for Skill 3",
        inStock: true
    }   
];


const cardHTML = cards.map(card => `
    <div class="bg-slate-800 rounded-lg overflow-hidden border-2 border-slate-700 p-4 text-center hover:rotate-2 transition-transform ease-in-out">
        <h3 class="text-xl font-bold mb-2 text-white">${card.title}</h3>
        <p class="text-slate-300 text-sm mb-4">${card.description}</p>
        <p class="font-bold text-blue-400 mb-4">${card.price}</p>
        <button 
            ${card.inStock ? "" : "disabled"} 
            class="${card.inStock ? 'bg-blue-500 hover:bg-blue-800' : 'bg-gray-500 cursor-not-allowed'} text-white py-2 px-4 rounded-full transition-colors"
        >
            ${card.inStock ? "Buy Now" : "Out of Stock"}
        </button>
    </div>
`).join('');


document.getElementById('services-container').innerHTML = cardHTML;