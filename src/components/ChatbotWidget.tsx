import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  MessageSquare,
  RotateCcw,
  Send,
  X,
} from 'lucide-react';
import {
  generateBotReply,
  QUICK_PROMPTS,
  WELCOME_MESSAGE,
  type ChatAction,
  type ChatMessage,
} from '../utils/chatEngine';
import { PRODUCTS, type ProductSample } from '../data/content';

interface ChatbotWidgetProps {
  open: boolean;
  onToggle: (next: boolean) => void;
  onOpenProduct: (product: ProductSample) => void;
  onOpenEnquiry: () => void;
  onOpenBrochure: () => void;
}

const CHAT_STORAGE_KEY = 'nexontech-chat-history';

export function ChatbotWidget({
  open,
  onToggle,
  onOpenProduct,
  onOpenEnquiry,
  onOpenBrochure,
}: ChatbotWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = sessionStorage.getItem(CHAT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ChatMessage[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [WELCOME_MESSAGE];
  });
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    try {
      sessionStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(messages.slice(-30)));
    } catch {
      // Ignore storage errors
    }
  }, [messages]);

  useEffect(() => {
    if (open) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = window.setTimeout(() => inputRef.current?.focus(), 180);
      return () => window.clearTimeout(timer);
    }
  }, [open, messages.length, isTyping]);

  const sendMessage = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    window.setTimeout(() => {
      const reply = generateBotReply(trimmed);
      setMessages((prev) => [...prev, reply]);
      setIsTyping(false);
    }, 360);
  };

  const handleAction = (action: ChatAction) => {
    if (action.type === 'whatsapp') {
      window.open(
        `https://wa.me/919962783386?text=${encodeURIComponent(action.target)}`,
        '_blank',
        'noopener,noreferrer'
      );
      return;
    }
    if (action.type === 'email') {
      window.location.href = `mailto:${action.target}?subject=${encodeURIComponent(
        'NexonTech Automation Enquiry'
      )}`;
      return;
    }
    if (action.type === 'linkedin') {
      window.open(action.target, '_blank', 'noopener,noreferrer');
      return;
    }
    if (action.type === 'enquiry') {
      onToggle(false);
      onOpenEnquiry();
      return;
    }
    if (action.type === 'brochure') {
      onToggle(false);
      onOpenBrochure();
      return;
    }
    if (action.type === 'product') {
      const found = PRODUCTS.find((p) => p.id === action.target);
      if (found) {
        onToggle(false);
        onOpenProduct(found);
      }
      return;
    }
    if (action.type === 'scroll') {
      onToggle(false);
      document.getElementById(action.target)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReset = () => {
    setMessages([WELCOME_MESSAGE]);
    setIsTyping(false);
    setInput('');
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {open && (
        <section
          aria-label="NexonTech Assistant Chat"
          className="nt-modal-panel w-[calc(100vw-2rem)] sm:w-[370px] h-[500px] max-h-[72vh] rounded-2xl border border-[#DCDFE6] dark:border-[#2C3240] bg-[#FFFFFF] dark:bg-[#13151B] shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Chat header */}
          <div className="px-4 py-3.5 border-b border-[#DCDFE6] dark:border-[#262A33] bg-[#F4F5F7] dark:bg-[#171A21] flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                aria-hidden="true"
                className="w-8 h-8 rounded-lg bg-[#12141A] border border-[#2E3442] flex items-center justify-center shrink-0"
              >
                <MessageSquare className="w-4 h-4 text-[#A3FF12]" />
              </div>
              <div className="min-w-0">
                <h2 className="font-display font-semibold text-sm text-[#111318] dark:text-[#F5F7FA] truncate">
                  NexonTech Assistant
                </h2>
                <p className="text-[11px] text-[#525866] dark:text-[#9CA3AF] truncate">
                  Products, embedded QA &amp; free demo help
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                aria-label="Restart chat"
                onClick={handleReset}
                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F5F7FA] hover:bg-[#E5E7EB] dark:hover:bg-[#232732] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                aria-label="Close chat assistant"
                onClick={() => onToggle(false)}
                className="inline-flex items-center justify-center w-8 h-8 rounded-md text-[#525866] dark:text-[#9CA3AF] hover:text-[#111318] dark:hover:text-[#F5F7FA] hover:bg-[#E5E7EB] dark:hover:bg-[#232732] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Message stream */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
            {messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`nt-faq-in flex flex-col gap-2 ${
                    isUser ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-[13.5px] leading-relaxed whitespace-pre-line ${
                      isUser
                        ? 'bg-[#111318] text-[#F5F7FA] dark:bg-[#A3FF12] dark:text-[#0B0C0F] font-medium'
                        : 'bg-[#F4F5F7] text-[#111318] dark:bg-[#1B1E26] dark:text-[#E5E7EB] border border-[#E5E7EB] dark:border-[#282D38]'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 max-w-[92%]">
                      {msg.actions.map((act) => (
                        <button
                          key={`${msg.id}-${act.label}`}
                          type="button"
                          onClick={() => handleAction(act)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 text-[11.5px] font-medium rounded-md border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#161920] text-[#111318] dark:text-[#E5E7EB] hover:border-[#2D7A00] dark:hover:border-[#A3FF12] hover:text-[#2D7A00] dark:hover:text-[#A3FF12] transition-colors cursor-pointer"
                        >
                          <span>{act.label}</span>
                          <ArrowUpRight className="w-3 h-3 shrink-0" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-start">
                <div className="rounded-xl px-3.5 py-2.5 text-xs text-[#525866] dark:text-[#9CA3AF] bg-[#F4F5F7] dark:bg-[#1B1E26] border border-[#E5E7EB] dark:border-[#282D38]">
                  Thinking...
                </div>
              </div>
            )}

            {/* Quick starter prompts when conversation is fresh */}
            {messages.length === 1 && !isTyping && (
              <div className="pt-2 space-y-2">
                <p className="text-[11px] font-medium text-[#525866] dark:text-[#9CA3AF]">
                  Quick questions
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => sendMessage(prompt)}
                      className="px-2.5 py-1.5 text-xs font-medium rounded-md bg-[#ECEEF2] dark:bg-[#1D212A] text-[#111318] dark:text-[#D1D5DB] hover:bg-[#DFE3EA] dark:hover:bg-[#272C38] transition-colors cursor-pointer"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Input bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="p-3 border-t border-[#DCDFE6] dark:border-[#262A33] bg-[#F4F5F7] dark:bg-[#171A21] flex items-center gap-2 shrink-0"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about billing, Excel, CANoe..."
              aria-label="Ask NexonTech Assistant"
              className="flex-1 min-w-0 px-3 py-2 text-sm rounded-lg border border-[#CFD4DE] dark:border-[#2E3441] bg-[#FFFFFF] dark:bg-[#0E0F12] text-[#111318] dark:text-[#F3F4F6] placeholder:text-[#828A99] focus:border-[#2D7A00] dark:focus:border-[#A3FF12] transition-colors"
            />
            <button
              type="submit"
              aria-label="Send message"
              disabled={!input.trim() || isTyping}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#A3FF12] text-[#0B0C0F] hover:bg-[#B4FF3D] disabled:opacity-40 transition-all shrink-0 cursor-pointer disabled:cursor-not-allowed"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </section>
      )}

      {/* Floating bottom launcher */}
      <button
        type="button"
        onClick={() => onToggle(!open)}
        aria-expanded={open}
        aria-label={open ? 'Minimize chat assistant' : 'Open chat assistant'}
        className="inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#A3FF12] text-[#0B0C0F] font-display font-semibold text-sm shadow-lg hover:bg-[#B4FF3D] active:scale-[0.97] transition-all cursor-pointer whitespace-nowrap shrink-0"
      >
        {open ? (
          <>
            <X className="w-4 h-4" aria-hidden="true" />
            Close Chat
          </>
        ) : (
          <>
            <MessageSquare className="w-4 h-4" aria-hidden="true" />
            Chat with Us
          </>
        )}
      </button>
    </div>
  );
}
