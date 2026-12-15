const chatMessages = document.getElementById("chat-messages");
const userInput = document.getElementById("user-input");
const sendButton = document.getElementById("send-button");
const typingIndicator = document.getElementById("typing-indicator");
const clearChatButton = document.getElementById("clear-chat");
let isTyping = false;

const botResponses = [
    { keywords: ["смартфон", "телефон", "pro"], reply: "📱 Смартфон Pro — 45 000 ₽\nКамера 108 МП, батарея 5000 мАч, гарантия 2 года." },
    { keywords: ["наушник", "wireless"], reply: "🎧 Наушники Wireless — 8 000 ₽\nШумоподавление, 30 часов работы, быстрая зарядка." },
    { keywords: ["ноутбук", "ultra"], reply: "💻 Ноутбук Ultra — 65 000 ₽\n16 ГБ RAM, SSD 512 ГБ, вес всего 1.5 кг." },
    { keywords: ["часы", "умные"], reply: "⌚ Умные часы — 12 000 ₽\nGPS, пульсометр, защита от воды, 7 дней без зарядки." },
    { keywords: ["планшет", "air"], reply: "📲 Планшет Air — 32 000 ₽\nЭкран 10.9 дюймов, идеален для учёбы и развлечений." },
    { keywords: ["колонка", "smart"], reply: "🔊 Колонка Smart — 6 500 ₽\nГолосовой помощник, мощный звук, поддержка Wi-Fi." },
    { keywords: ["мышь", "игровая"], reply: "🖱 Игровая мышь — 3 200 ₽\nRGB-подсветка, сенсор 16000 DPI, 6 программируемых кнопок." },
    { keywords: ["клавиатура", "mech"], reply: "⌨ Клавиатура Mech — 7 800 ₽\nМеханические свитчи, горячая замена, подсветка." },
    { keywords: ["монитор", "27"], reply: "🖥 Монитор 27\" — 28 000 ₽\n2K разрешение, 144 Гц, идеален для игр." },
    { keywords: ["доставк", "привез", "когда"], reply: "🚚 Доставка 1-3 дня. Бесплатно при заказе от 5000 ₽." },
    { keywords: ["оплат", "карт", "перевод"], reply: "💳 Принимаем карты Visa, MC, МИР и СБП. Есть рассрочка 0%." },
    { keywords: ["гаранти", "вернуть", "обмен"], reply: "✅ Гарантия 1-2 года. Возврат в течение 14 дней." },
    { keywords: ["скидк", "акци", "промокод"], reply: "🎁 Промокод FIRST10 — скидка 10% на первый заказ!" },
    { keywords: ["привет", "здравствуй", "хай"], reply: "Привет! Чем могу помочь? Спросите о товарах или доставке." },
    { keywords: ["спасибо", "благодар"], reply: "Пожалуйста! Обращайтесь ещё 😊" },
    { keywords: ["пока", "до свидания"], reply: "До встречи! Хорошего дня! 👋" },
];

function getBotReply(text) {
    const lower = text.toLowerCase();
    for (const item of botResponses) {
        if (item.keywords.some(kw => lower.includes(kw))) {
            return item.reply;
        }
    }
    return "Не понял вопрос 😅 Спросите о товарах, доставке, оплате или гарантиях.";
}

function addMessage(text, isUser) {
    const messageElement = document.createElement("div");
    messageElement.classList.add("message");
    messageElement.classList.add(isUser ? "user-message" : "bot-message");
    const userAvatar = "https://cdn-icons-png.flaticon.com/512/847/847969.png";
    const botAvatar = "https://cdn-icons-png.flaticon.com/512/4712/4712039.png";
    const formattedText = text.replace(/\n/g, "<br>");
    messageElement.innerHTML = `<img src="${isUser ? userAvatar : botAvatar}" alt="${isUser ? "Пользователь" : "Бот"}" class="message-avatar"> <div class="message-text">${formattedText}</div>`;
    chatMessages.appendChild(messageElement);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function handlSendMessage() {
    const userText = userInput.value.trim();
    if (userText === "" || isTyping) return;

    addMessage(userText, true);
    userInput.value = "";
    isTyping = true;
    userInput.disabled = true;
    sendButton.disabled = true;
    typingIndicator.style.display = "flex";
    chatMessages.scrollTop = chatMessages.scrollHeight;

    setTimeout(() => {
        const reply = getBotReply(userText);
        addMessage(reply, false);
        isTyping = false;
        typingIndicator.style.display = "none";
        userInput.disabled = false;
        sendButton.disabled = false;
        userInput.focus();
    }, 1000 + Math.random() * 1000);
}

function clearChatHistory() {
    if (isTyping) {
        isTyping = false;
        typingIndicator.style.display = "none";
        userInput.disabled = false;
        sendButton.disabled = false;
    }
    const welcomeMessage = chatMessages.querySelector(".bot-message");
    chatMessages.innerHTML = "";
    if (welcomeMessage) {
        chatMessages.appendChild(welcomeMessage);
    }
}

sendButton.addEventListener("click", handlSendMessage);
userInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        handlSendMessage();
    }
});
clearChatButton.addEventListener("click", clearChatHistory);

// Кнопки на карточках товаров
document.querySelectorAll(".order-btn").forEach(btn => {
    btn.addEventListener("click", () => {
        const product = btn.dataset.product;
        userInput.value = `Расскажите про ${product}`;
        handlSendMessage();
        document.querySelector(".chat-section").scrollIntoView({ behavior: "smooth" });
    });
});