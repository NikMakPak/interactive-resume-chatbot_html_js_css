class ChatManager {
    constructor() {
        this.currentBlock = 'initial';
        this.messageHistory = [];
        this.chatMessages = document.getElementById('chatMessages');
        this.buttonsContainer = document.getElementById('buttonsContainer');
    }

    init() {
        this.showBlock('initial');
    }

    async showBlock(blockName) {
        const block = chatBlocks[blockName];
        if (!block) return;

        this.currentBlock = blockName;
        this.buttonsContainer.innerHTML = '';

        // Add messages with delay
        for (const message of block.messages) {
            await this.addMessageWithDelay(message);
        }

        // Show buttons after messages
        this.showButtons(block.buttons);
    }

    async addMessageWithDelay(messageData) {
        if (messageData.type === 'profile') {
            this.addProfileMessage(messageData);
        } else if (messageData.type === 'bot') {
            await this.addBotMessage(messageData);
        } else if (messageData.type === 'user') {
            this.addUserMessage(messageData);
        }
        this.scrollToBottom();
    }

    addProfileMessage(messageData) {
        const profileDiv = document.createElement('div');
        profileDiv.className = 'message bot';
        profileDiv.innerHTML = `
            <div class="profile-section">
                <div class="profile-image">
                    <img src="${messageData.image}" alt="Nikita">
                </div>
                <div class="welcome-text">${messageData.text}</div>
                <div class="goal-text">${messageData.goal}</div>
            </div>
        `;
        this.chatMessages.appendChild(profileDiv);
    }

    async addBotMessage(messageData) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message bot';
        
        // Show emoji avatar if provided
        if (messageData.emoji) {
            messageDiv.innerHTML = `<div class="emoji-avatar">${messageData.emoji}</div>`;
        }

        // Show typing indicator
        await AnimationManager.showTypingIndicator(messageDiv);

        // Show actual message
        messageDiv.innerHTML = `
            ${messageData.emoji ? `<div class="emoji-avatar">${messageData.emoji}</div>` : ''}
            <div class="message-content">${messageData.text}</div>
        `;
        this.chatMessages.appendChild(messageDiv);

        await new Promise(resolve => setTimeout(resolve, animationConfig.timing.messageDelay));
    }

    addUserMessage(messageData) {
        const messageDiv = document.createElement('div');
        messageDiv.className = 'message user';
        messageDiv.innerHTML = `<div class="message-content">${messageData.text}</div>`;
        this.chatMessages.appendChild(messageDiv);
    }

    showButtons(buttons) {
        this.buttonsContainer.innerHTML = '';
        
        buttons.forEach((button, index) => {
            setTimeout(() => {
                const btn = this.createButton(button);
                this.buttonsContainer.appendChild(btn);
                AnimationManager.fadeIn(btn);
            }, index * animationConfig.timing.buttonDelay);
        });
    }

    createButton(button) {
        const btn = document.createElement('button');
        btn.className = 'chat-button';
        
        if (button.isContact) {
            btn.className += ' contact';
            btn.innerHTML = `
                <svg class="arrow-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
                ${button.text}
            `;
        } else if (button.isBack) {
            btn.className += ' back';
            btn.textContent = button.text;
        } else {
            btn.textContent = button.text;
        }

        btn.onclick = () => this.handleButtonClick(button);
        return btn;
    }

    async handleButtonClick(button) {
        // Add user message
        this.addUserMessage({
            type: 'user',
            text: button.text.replace('← ', '').replace('Back to ', '')
        });
        
        // Fade out buttons
        const buttons = this.buttonsContainer.querySelectorAll('.chat-button');
        await Promise.all(Array.from(buttons).map((btn, index) => {
            return new Promise(resolve => {
                setTimeout(() => {
                    AnimationManager.fadeOut(btn).then(resolve);
                }, index * 50);
            });
        }));
        
        // Navigate to next block
        this.showBlock(button.next);
    }

    scrollToBottom() {
        this.chatMessages.scrollTop = this.chatMessages.scrollHeight;
    }
}
