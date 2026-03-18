'use client'

import Script from "next/script";

// Extend the global Window interface to include chatbotConfig
declare global {
  interface Window {
    chatbotConfig?: {
      id: string;
    };
  }
}

export default function Chatbot() {
    // This function will be called once the script has loaded
    const initializeChatbot = () => {
        if (window) {
            window.chatbotConfig = {
                id: "clxhcjqcn000brc11a4z38v0c"
            };
        }
    };

    return (
        <Script
            src="/chatbot.js"
            strategy="afterInteractive"
            onLoad={initializeChatbot}
        />
    );
}
