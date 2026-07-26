import React from 'react';
import { MessageSquare } from 'lucide-react';

interface FloatingGoogleChatProps {
  onOpen: () => void;
}

export const FloatingGoogleChat: React.FC<FloatingGoogleChatProps> = ({ onOpen }) => {
  return (
    <button
      onClick={onOpen}
      id="floating-google-chat-btn"
      aria-label="Open Google Chat live workspace"
      className="fixed bottom-20 right-6 z-40 bg-neutral-900 text-emerald-400 p-3.5 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 group border border-emerald-500/40 hover:bg-emerald-500 hover:text-black"
    >
      <MessageSquare className="w-6 h-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-bold pl-0 group-hover:pl-2">
        Google Chat
      </span>
    </button>
  );
};
