const chatArea = document.getElementById('chatArea');
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const stickerBtn = document.getElementById('stickerBtn');
const stickerPopover = document.getElementById('stickerPopover');
const closeStickers = document.getElementById('closeStickers');
const stickerGrid = document.getElementById('stickerGrid');

// Initialize Rive Stickers in the Grid
function initStickers() {
    const stickerItems = document.querySelectorAll('.sticker-item');

    stickerItems.forEach(item => {
        const artboard = item.dataset.artboard;
        const canvas = item.querySelector('canvas');

        if (artboard && canvas) {
            new rive.Rive({
                src: 'sticker.riv',
                canvas: canvas,
                artboard: artboard,
                stateMachines: ['State Machine 1'],
                autoplay: true,
                autoBind: true,
                onLoad: () => {
                    // Optional: resize
                    // item.rivInstance.resizeDrawingSurfaceToCanvas();
                }
            });
        }
    });
}

// Call initialization
initStickers();

// Event Listeners
sendBtn.addEventListener('click', sendMessage);
messageInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

stickerBtn.addEventListener('click', () => {
    stickerPopover.classList.toggle('active');
});

closeStickers.addEventListener('click', () => {
    stickerPopover.classList.remove('active');
});

// Handle sticker selection
stickerGrid.addEventListener('click', (e) => {
    const item = e.target.closest('.sticker-item');
    if (!item) return;

    const artboard = item.dataset.artboard;
    if (artboard) {
        sendRiveSticker(artboard);
        stickerPopover.classList.remove('active');
    }
});

function sendMessage() {
    const text = messageInput.value.trim();
    if (text) {
        appendMessage(text, 'outgoing');
        messageInput.value = '';

        // Simulate reply
        setTimeout(() => {
            appendMessage('That sounds great!', 'incoming');
        }, 1500);
    }
}

function appendMessage(content, type) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', type);

    const bubble = document.createElement('div');
    bubble.classList.add('bubble');
    bubble.textContent = content;

    const time = document.createElement('span');
    time.classList.add('timestamp');
    time.textContent = getCurrentTime();

    msgDiv.appendChild(bubble);
    msgDiv.appendChild(time);
    chatArea.appendChild(msgDiv);

    // Animate in
    requestAnimationFrame(() => {
        msgDiv.style.opacity = '0';
        msgDiv.style.transform = 'translateY(10px)';

        requestAnimationFrame(() => {
            msgDiv.style.transition = 'all 0.3s ease';
            msgDiv.style.opacity = '1';
            msgDiv.style.transform = 'translateY(0)';
        });
    });

    scrollToBottom();
}

function sendRiveSticker(artboardName) {
    const msgDiv = document.createElement('div');
    msgDiv.classList.add('message', 'outgoing');

    const bubble = document.createElement('div');
    bubble.classList.add('bubble', 'sticker-bubble');
    // Transparent background for stickers
    bubble.style.background = 'transparent';
    bubble.style.padding = '0';
    bubble.style.boxShadow = 'none';

    const stickerContainer = document.createElement('div');
    stickerContainer.classList.add('sticker-message-content');

    // Create specific canvas for this message
    const uniqueId = 'rive-' + Date.now() + Math.random().toString(36).substr(2, 9);
    const canvas = document.createElement('canvas');
    canvas.id = uniqueId;
    canvas.width = 150;
    canvas.height = 150;

    stickerContainer.appendChild(canvas);
    bubble.appendChild(stickerContainer);
    msgDiv.appendChild(bubble);

    const time = document.createElement('span');
    time.classList.add('timestamp');
    time.textContent = getCurrentTime();
    msgDiv.appendChild(time);

    chatArea.appendChild(msgDiv);
    scrollToBottom();

    // Initialize Rive for this specific message instance
    // We create a new Rive instance for each sent sticker in the chat history
    new rive.Rive({
        src: 'sticker.riv',
        canvas: canvas,
        artboard: artboardName,
        stateMachines: ['State Machine 1'],
        autoplay: true
    });

    // Simulate reply to sticker
    setTimeout(() => {
        appendMessage('Wow, cool sticker!', 'incoming');
    }, 2000);
}

function getCurrentTime() {
    return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function scrollToBottom() {
    chatArea.scrollTop = chatArea.scrollHeight;
}
