document.getElementById("sendBtn").addEventListener("click", sendMessage);
document.getElementById("userInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") sendMessage();
});

function addMessage(text, sender) {
    const msgContainer = document.createElement("div");
    msgContainer.classList.add("message", sender === "user" ? "user-message" : "bot-message");

    const msgText = document.createElement("div");
    msgText.innerText = text;

    const time = document.createElement("div");
    time.classList.add("timestamp");
    time.innerText = new Date().toLocaleTimeString();

    msgContainer.appendChild(msgText);
    msgContainer.appendChild(time);

    const chatMessages = document.getElementById("chatMessages");
    chatMessages.appendChild(msgContainer);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotResponse(input) {
    const lower = input.toLowerCase();

    // Weather intent
    if (lower.includes("weather") || lower.includes("temperature") || lower.includes("forecast")) {
        let cityMatch = lower.match(/in\s+([a-z\s]+)/);
        let city = cityMatch ? cityMatch[1].trim() : "your city";
        const conditions = ["sunny", "rainy", "cloudy", "windy"];
        let temp = Math.floor(Math.random() * 15) + 20;
        return `Weather in ${city}: ${conditions[Math.floor(Math.random() * conditions.length)]}, ${temp}°C`;
    }

    // Joke intent
    if (lower.includes("joke") || lower.includes("funny")) {
        const jokes = [
            "Why did the developer go broke? Because they used up all their cache.",
            "Why do Java developers wear glasses? Because they don't C#.",
            "I told my computer I needed a break, and it said: ‘No problem — I’ll go to sleep.’"
        ];
        return jokes[Math.floor(Math.random() * jokes.length)];
    }

    // Add numbers intent
    if (lower.includes("add") || lower.includes("sum") || lower.includes("+")) {
        let numbers = input.match(/[-+]?\d*\.?\d+/g);
        if (numbers && numbers.length >= 2) {
            let sum = parseFloat(numbers[0]) + parseFloat(numbers[1]);
            return `The sum is ${sum}`;
        } else {
            return "Please provide two numbers to add.";
        }
    }

    return "I didn't understand that. Try asking for weather, a joke, or to add numbers.";
}

function sendMessage() {
    const inputElem = document.getElementById("userInput");
    const userText = inputElem.value.trim();
    if (userText === "") return;
    addMessage(userText, "user");
    inputElem.value = "";

    setTimeout(() => {
        const botReply = getBotResponse(userText);
        addMessage(botReply, "bot");
    }, 500);
}
