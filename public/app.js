
const chatWindow = document.getElementById("chatWindow");

const chatMessages = document.getElementById("chatMessages");

const chatInput = document.getElementById("chatInput");
const chatSubmitButton = document.querySelector("#chatForm button[type='submit']");
let requestPending = false;

function openChat() {
    chatWindow.classList.add("open");
    chatWindow.setAttribute("aria-hidden", "false");
    chatInput.focus();
}

function closeChat() {
    chatWindow.classList.remove("open");
    chatWindow.setAttribute("aria-hidden", "true");
}

function quickAsk(question) {
    chatInput.value = question;
    sendMessage(question);
}

function addMessage(message, type) {

    const div = document.createElement("div");

    div.className =
        type === "user" ? "user-message" : "bot-message";

    div.textContent = message;

    chatMessages.appendChild(div);

    chatMessages.scrollTop = chatMessages.scrollHeight;

    return div;
}

async function sendMessage(message) {

    if (!message.trim() || requestPending) return;

    addMessage(message, "user");

    chatInput.value = "";
    requestPending = true;
    chatInput.disabled = true;
    chatSubmitButton.disabled = true;

    const loading = addMessage(
        "AI assistant is thinking...",
        "bot"
    );

    try {

        const response = await fetch("/api/chat", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                message: message
            })
        });

        let data;
        try {
            data = await response.json();
        } catch {
            throw new Error("The helpdesk server returned an invalid response.");
        }

        if (!response.ok) {
            throw new Error(data.error || "Chat request failed.");
        }

        loading.remove();

        addMessage(data.reply, "bot");

    } catch (error) {

        loading.remove();

        addMessage(
            error instanceof TypeError
                ? "Unable to reach the helpdesk server. Please check your connection and try again."
                : error.message,
            "bot"
        );
    } finally {
        requestPending = false;
        chatInput.disabled = false;
        chatSubmitButton.disabled = false;
    }
}

document.getElementById("chatForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        sendMessage(chatInput.value);

    });

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape" && chatWindow.classList.contains("open")) {
        closeChat();
    }
});

document.querySelectorAll("#mainNav .nav-link").forEach(function(link) {
    link.addEventListener("click", function() {
        const nav = document.getElementById("mainNav");
        if (nav.classList.contains("show") && window.bootstrap) {
            window.bootstrap.Collapse.getOrCreateInstance(nav).hide();
        }
    });
});

if (new URLSearchParams(window.location.search).get("chat") === "1") {
    openChat();
}
