class AnimationManager {
    static ANIMATION_CLASSES = {
        fadeOut: 'fade-out',
        fadeIn: 'fade-in'
    };

    static applyAnimation(element, animationClass) {
        element.classList.add(animationClass);
    }

    static removeAnimation(element, animationClass) {
        element.classList.remove(animationClass);
    }

    static async fadeOut(element) {
        this.applyAnimation(element, this.ANIMATION_CLASSES.fadeOut);
        await new Promise(resolve => setTimeout(resolve, animationConfig.timing.fadeOutDuration));
    }

    static fadeIn(element) {
        this.applyAnimation(element, this.ANIMATION_CLASSES.fadeIn);
    }

    static createTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.innerHTML = `
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
            <div class="typing-dot"></div>
        `;
        return typingDiv;
    }

    static async showTypingIndicator(element, duration = animationConfig.timing.typingDuration) {
        const typingDiv = this.createTypingIndicator();
        element.appendChild(typingDiv);
        await new Promise(resolve => setTimeout(resolve, duration));
        element.removeChild(typingDiv);
    }
}
