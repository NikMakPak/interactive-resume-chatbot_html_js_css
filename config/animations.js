const animationConfig = {
    timing: {
        messageDelay: 800, // Delay between messages in ms
        typingDuration: 600, // Duration of typing animation
        buttonDelay: 100, // Delay between button appearances
        fadeOutDuration: 300, // Duration of fade out animation
    },
    effects: {
        pulse: {
            scale: 1.05,
            duration: '2s'
        },
        blink: {
            minOpacity: 0.5,
            duration: '2s'
        },
        slide: {
            distance: '10px',
            duration: '0.3s'
        },
        wave: {
            angle: 20,
            duration: '1s'
        },
        typing: {
            dotDelay: 0.2,
            jumpHeight: '10px',
            duration: '1.4s'
        }
    }
};
