'use client';

import { useEffect, useRef } from "react";

const BOT_ID = "sseiwiz";
const BOT_HOST = "https://lmsbot.autogpt.tools";

export default function ChatBot() {
  const chatInitiatedRef = useRef(false);
  const outerTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const innerTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const customCss = window.location.origin + "/my-theme.css";
    const script = document.createElement("script");
    script.src = `${BOT_HOST}/assets/modules/channel-web/inject.js`;
    script.async = true;

    const messageHandler = (event: MessageEvent) => {
      
      if (event.data?.name === 'webchatLoaded' && !chatInitiatedRef.current) {
        // Clear any existing outer timeout before setting a new one
        if (outerTimeoutRef.current) {
          clearTimeout(outerTimeoutRef.current);
        }
        
        outerTimeoutRef.current = setTimeout(() => {
          chatInitiatedRef.current = true;
          (window as any).botpressWebChat.sendEvent({
            type: 'show'
          });
          
          // Clear any existing inner timeout before setting a new one
          if (innerTimeoutRef.current) {
            clearTimeout(innerTimeoutRef.current);
          }
          
          innerTimeoutRef.current = setTimeout(() => {
            console.log('webchatLoaded');
            (window as any).botpressWebChat.sendEvent({
              type: 'proactive-trigger',
              channel: 'web'
            });
            innerTimeoutRef.current = null;
          }, 1000);
          
          outerTimeoutRef.current = null;
        },30000);
      }
    };

    script.onload = () => {
      Object.keys(localStorage)
        .filter(k => k.startsWith("bp/") || k.startsWith("webchat/"))
        .forEach(k => localStorage.removeItem(k));
      sessionStorage.clear();

      const newUserId = "user-" + Date.now() + "-" + Math.random().toString(36).slice(2);

      (window as any).botpressWebChat.init({
        host: BOT_HOST,
        botId: BOT_ID,
        userId: newUserId,
        showPoweredBy: false,
        enablePersistHistory: false,
        enableReset: false,
        botName: "SSEIwiz",
        extraStylesheet: customCss,
        params: { reset: Date.now() }
      });

      window.addEventListener('message', messageHandler);
    };

    document.body.appendChild(script);
    
    return () => {
      // Clean up event listener
      window.removeEventListener('message', messageHandler);
      
      // Clean up outer timeout
      if (outerTimeoutRef.current) {
        clearTimeout(outerTimeoutRef.current);
        outerTimeoutRef.current = null;
      }
      
      // Clean up inner timeout
      if (innerTimeoutRef.current) {
        clearTimeout(innerTimeoutRef.current);
        innerTimeoutRef.current = null;
      }
      
      // Clean up script element
      const scripts = document.querySelectorAll(`script[src="${script.src}"]`);
      scripts.forEach(s => s.remove());
      
      // Clean up iframe
      const iframe = document.querySelector("iframe[src*='botpress']");
      if (iframe) iframe.remove();
      
      // Reset the ref for potential remount
      chatInitiatedRef.current = false;
    };
  }, []);

  return <div />;
}
