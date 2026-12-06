
const chatMessages = document.getElementById("chat-messages");
const chatOptions = document.getElementById("chat-options");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const restartButton = document.getElementById("restart-chat");

let chatStep = 0;

const outfitAnswers = {
    occasion: "",
    style: "",
    colour: "",
    budget: "",
    details: ""
};

const chatQuestions = [
    {
        question: "What kind of look are you imagining?",
        options: [
            "🎀 Coquette",
            "✨ Elegant",
            "🌷 Soft feminine",
            "🖤 Y2K",
            "Minimal chic",
            "Streetwear"
        ],
        key: "style"
    },
    {
        question: "Lovely choice! Which colour palette do you love?",
        options: [
            "Blush pink",
            "Burgundy",
            "White",
            "Black",
            "Pastel shades",
            "Surprise me"
        ],
        key: "colour"
    },
    {
        question: "What's your budget for this outfit?",
        options: [
            "Under ₹1,000",
            "₹1,000–₹2,000",
            "₹2,000–₹3,500",
            "₹3,500+"
        ],
        key: "budget"
    },
    {
        question: "Any little details you want in your outfit? You can type anything — bows, lace, fitted sleeves, a special neckline, or whatever you're dreaming of!",
        options: [
            "Cute bows 🎀",
            "Lace details",
            "Floral design",
            "Surprise me ✨"
        ],
        key: "details"
    }
];

function addMessage(text, sender = "bot") {
    const message = document.createElement("div");
    message.className = `chat-message ${sender}-message`;

    if (sender === "bot") {
        const avatar = document.createElement("div");
        avatar.className = "message-avatar";
        avatar.textContent = "M";
        message.appendChild(avatar);
    }

    const content = document.createElement("div");
    content.className = "message-content";

    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    content.appendChild(paragraph);

    message.appendChild(content);
    chatMessages.appendChild(message);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showOptions(options) {
    chatOptions.innerHTML = "";

    options.forEach(option => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "chat-option";
        button.textContent = option;
        button.dataset.answer = option;

        button.addEventListener("click", () => {
            handleAnswer(option);
        });

        chatOptions.appendChild(button);
    });
}

function handleAnswer(answer) {
    if (!answer.trim()) return;

    addMessage(answer, "user");
    chatOptions.innerHTML = "";

    if (chatStep === 0) {
        outfitAnswers.occasion = answer;

        addMessage("Ooh, cute! Let's find your perfect look 💗");
        askNextQuestion();
        return;
    }

    const currentQuestion = chatQuestions[chatStep - 1];

    if (currentQuestion) {
        outfitAnswers[currentQuestion.key] = answer;
    }

    askNextQuestion();
}

function askNextQuestion() {
    if (chatStep < chatQuestions.length) {
        const currentQuestion = chatQuestions[chatStep];

        addMessage(currentQuestion.question);
        showOptions(currentQuestion.options);

        chatStep++;
    } else {
        showOutfitSuggestion();
    }
}

function showOutfitSuggestion() {
    addMessage(
        "I have a lovely outfit idea for you! Here's the look I'd suggest based on your choices ✨"
    );

    const suggestion = document.createElement("div");
    suggestion.className = "chat-message bot-message";

    const avatar = document.createElement("div");
    avatar.className = "message-avatar";
    avatar.textContent = "M";

    const content = document.createElement("div");
    content.className = "message-content";

    const card = document.createElement("div");
    card.className = "outfit-suggestion";

    const title = document.createElement("h3");
    title.textContent = "Your Mavella Outfit Concept";

    const description = document.createElement("p");
    description.textContent =
        `For your ${outfitAnswers.occasion}, I'd suggest a ` +
        `${outfitAnswers.style} outfit in ${outfitAnswers.colour}. ` +
        `Your budget: ${outfitAnswers.budget}. ` +
        `Details: ${outfitAnswers.details}.`;

    const note = document.createElement("p");
    note.textContent =
        "This is your initial style concept. Mavella can review your idea for custom creation.";

    const customButton = document.createElement("button");
    customButton.type = "button";
    customButton.textContent = "Request Custom Creation";

    customButton.addEventListener("click", () => {
        addMessage("I'd love to request this outfit for custom creation!", "user");

        addMessage(
            "Amazing! 💗 Your design idea is ready to be reviewed by the Mavella team. " +
            "The team would confirm fabric, measurements, price and production time before placing an order."
        );

        customButton.disabled = true;
        customButton.textContent = "Request noted";
    });

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(note);
    card.appendChild(customButton);

    content.appendChild(card);
    suggestion.appendChild(avatar);
    suggestion.appendChild(content);

    chatMessages.appendChild(suggestion);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    chatOptions.innerHTML = "";
    showOptions(["Change my style", "Try another colour", "Start a new outfit"]);
}

chatForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message) return;

    chatInput.value = "";
    handleAnswer(message);
});

restartButton.addEventListener("click", function() {
    chatStep = 0;

    outfitAnswers.occasion = "";
    outfitAnswers.style = "";
    outfitAnswers.colour = "";
    outfitAnswers.budget = "";
    outfitAnswers.details = "";

    chatMessages.innerHTML = "";

    addMessage(
        "Hi, lovely! Welcome to Mavella ✨ Let's create an outfit that feels completely you. What are you dressing up for?"
    );

    showOptions([
        "Birthday party 🎂",
        "Casual day out 🌷",
        "Date night 💕",
        "College 🎀",
        "Wedding / Special event ✨",
        "Something else"
    ]);
});

// First chat options
showOptions([
    "Birthday party 🎂",
    "Casual day out 🌷",
    "Date night 💕",
    "College 🎀",
    "Wedding / Special event ✨",
    "Something else"
]);
