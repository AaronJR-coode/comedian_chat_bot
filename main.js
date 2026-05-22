const jokeButton = document.getElementById("requestJokeButton");

let jokeIndex = 0;  

const jokes = [
    ["What did 0 say to 8", "Nice belt"],
    ["What did Nine say Ten", "Nice Turn"],
    ["What comes around once", "But never twice"],
    ["What is full of holes but still holds water?", "A sponge"],
    ["Why did the pony ask for a glass of water?", "Because he was a little horse!"],
    ["Why can't leopards play hide-and-seek?", "Because they're always spotted"],
    ["What goes up but never comes down?", "Your age"],
    ["I have cities but no houses, mountains but no trees, and water but no fish. What am I?", "A map"]
];

const chatContent = document.querySelector(".chat-content");

function appendBotMessage(messageText) {
    const messageDiv = document.createElement("div");
    messageDiv.className = "message bot-message";
    
    const avatar = document.createElement("div");
    avatar.className = "message-avatar fas fa-robot";

    const contentDiv = document.createElement("div");
    contentDiv.className = "message-content";
    contentDiv.textContent = messageText;


    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);

    chatContent.appendChild(messageDiv);
}


function appendUserMessage(messageText) {
    const messageDiv = document.createElement("div");
    messageDiv.className = "message user-message";
    
    const avatar = document.createElement("div");
    avatar.className = "message-avatar fas fa-smile";

    const contentDiv = document.createElement("div");
    contentDiv.className = "message-content";
    contentDiv.textContent = "Tell me a joke!";


    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);

    chatContent.appendChild(messageDiv);
}


appendBotMessage("Hello! I am Comedian Bot, here to make you laugh. Let me think of a joke.")

function requestJoke() {
    appendUserMessage()
    if (jokeIndex >= jokes.length) {
        appendBotMessage("Sorry am out of jokes at the moment!");
        return;
    }

    jokeButton.style.display = "none";

    setTimeout(function () {
        appendBotMessage("Ok, got one.")
    }, 1000);

    setTimeout(function () {
        appendBotMessage(jokes[jokeIndex][0])
    }, 1500);

    setTimeout(function () {
        appendBotMessage(jokes[jokeIndex][1])
        jokeButton.style.display = "inline-block";
        jokeIndex++;
    }, 2000);
}