const chatBlocks = {
  initial: {
    messages: [
      {
        type: "profile",
        image:
          "https://storage.googleapis.com/media.landbot.io/819937/channels/V6HJM36DFWMVHKOLNJ2X9NOS0ADRTQC3.png",
        text: '<span class="wave">👋</span> Hi there! I\'m Nik, and I created this bot to showcase my <span class="highlight">career experience</span> in the most engaging way, with a focus on product management.',
        goal: "My goal is to combine my technical foundation with business expertise <strong>to grow into an IT Product Manager</strong>.<br><br>I'm here to connect, learn about your company, and explore how I could contribute in the future!",
      },
      {
        type: "bot",
        text: "What would you like to know about me?",
        emoji: "🤖",
      },
    ],
    buttons: [
      { text: "Tell me your experience!", next: "experience" },
      { text: "What's your product exp?", next: "product" },
      { text: "What are your key skills?", next: "skills" },
      { text: "What makes you a leader?", next: "leadership" },
      { text: "Show Nik's contacts", next: "contacts", isContact: true },
    ],
  },
  experience: {
    messages: [
      {
        type: "bot",
        text: "I have 5+ years of experience in IT, starting as a developer and evolving into product-focused roles. Here's my journey:",
        emoji: "💼",
      },
      {
        type: "bot",
        text: "🚀 <strong>Current Role:</strong> Product Owner at TechCorp<br>📊 Led 3 major product launches<br>👥 Managing cross-functional teams of 15+ people<br>📈 Increased user engagement by 45%",
      },
      {
        type: "bot",
        text: "What specific area would you like to explore?",
      },
    ],
    buttons: [
      { text: "Technical Background", next: "technical" },
      { text: "Product Achievements", next: "achievements" },
      { text: "Team Leadership", next: "team" },
      { text: "← Back to Main Menu", next: "initial", isBack: true },
    ],
  },
  // ... остальные блоки диалогов копируются из оригинального файла
};
