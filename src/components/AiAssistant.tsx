import { useState, useRef, useEffect } from "react";
import { MessageSquareCode, Sparkles, Send, Loader2, ArrowRight, RefreshCw, X } from "lucide-react";
import { ChatMessage } from "../types";

interface AiAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AiAssistant({ isOpen, onClose }: AiAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "model",
      content: "Hello! I am **Finley**, your PetCorp AI Care Specialist & Aquarist Companion. How can I help you design your dream aquascape or care for your pets today?",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const recommendedPrompts = [
    "How do I clean and cycle my new 3-feet tank?",
    "Which plants are beginner friendly?",
    "Is Discus compatible with Angelfish?",
    "How does your Live-Arrival Guarantee work?",
  ];

  // Auto-scroll messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: messages, // Send history along to maintain conversational context
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to communicate with Finley.");
      }

      setMessages((prev) => [...prev, { role: "model", content: data.reply }]);
    } catch (err: any) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          role: "model",
          content: `⚠️ Help! ${err.message || "I had trouble swimming back with the answer. Please check if your Gemini key is enabled or try again."}`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="ai-assistant-drawer">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onClick={onClose}></div>

      {/* Drawer Container */}
      <div className="absolute inset-y-0 right-0 flex max-w-full pl-5">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col h-full border-l border-gray-200">
          
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-[#FF6B35] text-white">
            <div className="flex items-center gap-2">
              <MessageSquareCode className="h-5 w-5 text-white animate-bounce" />
              <div>
                <h2 className="font-serif text-lg font-bold">Finley AI Assistant</h2>
                <p className="text-[10px] uppercase font-bold tracking-wider text-orange-200">Certified Botanical Aquarist Advisor</p>
              </div>
            </div>
            <button onClick={onClose} className="rounded-full bg-black/10 hover:bg-black/20 text-white p-1 text-xs font-bold leading-none w-7 h-7 flex items-center justify-center">
              ✕
            </button>
          </div>

          {/* Conversational Window */}
          <div className="flex-1 overflow-y-auto px-6 py-5 bg-slate-50 space-y-4">
            
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs leading-relaxed font-semibold shadow-sm ${
                    msg.role === "user"
                      ? "bg-[#0B4F6C] text-white rounded-br-none"
                      : "bg-white text-gray-800 rounded-bl-none border border-gray-200"
                  }`}
                >
                  {/* Quick raw formatted parser avoiding heavy markdown render packages */}
                  <p className="whitespace-pre-wrap">
                    {msg.content.includes("**") 
                      ? msg.content.split("**").map((text, i) => (i % 2 === 1 ? <strong className="font-extrabold text-[#FF6B35]" key={i}>{text}</strong> : text))
                      : msg.content
                    }
                  </p>
                </div>
                <span className="text-[9px] font-bold text-gray-400 mt-1 uppercase price-text">
                  {msg.role === "user" ? "You" : "Finley"}
                </span>
              </div>
            ))}

            {isLoading && (
              <div className="flex items-center gap-2.5 text-xs text-gray-500 font-bold bg-white border border-gray-150 rounded-xl p-3.5 w-max">
                <Loader2 className="h-4 w-4 animate-spin text-[#FF6B35]" />
                <span>Finley is swimming back with parameters...</span>
              </div>
            )}
            
            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Recommendations */}
          {messages.length === 1 && (
            <div className="px-6 py-3 border-t border-gray-100 bg-white">
              <p className="text-[10px] font-bold uppercase tracking-wider text-gray-450 mb-2 flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-[#F4C430]" fill="#F4C430" /> Recommended Inquiries
              </p>
              <div className="flex flex-col gap-1.5">
                {recommendedPrompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleSendMessage(p)}
                    className="w-full text-left rounded-lg bg-slate-50 border border-slate-200 p-2.5 text-[11px] font-semibold text-gray-700 hover:bg-slate-100 hover:border-orange-200 transition flex items-center justify-between"
                  >
                    <span>{p}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#FF6B35] shrink-0 ml-1" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Chat form */}
          <div className="px-6 py-4 border-t border-gray-150 bg-white">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(input);
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask biological cycle advice, feeds level..."
                className="flex-1 bg-slate-100 border border-transparent rounded-full px-4.5 py-2.5 text-xs font-semibold focus:border-[#FF6B35] focus:bg-white focus:outline-none"
                id="ai-user-query-input"
              />
              <button
                type="submit"
                disabled={isLoading}
                className="rounded-full bg-[#FF6B35] text-white p-2.5 hover:bg-[#e0531e] disabled:opacity-50 inline-flex items-center justify-center shrink-0"
                id="ai-send-query-btn"
              >
                <Send className="h-4.5 w-4.5" />
              </button>
            </form>

            <div className="mt-3 flex items-center justify-between text-[10px] text-gray-400 font-medium">
              <span>Powered by Gemini 3.5-flash AI Model</span>
              <button
                onClick={() =>
                  setMessages([
                    {
                      role: "model",
                      content: "Chat restarted! Ask me anything regarding filters, setups, hardscape, or fish combinations.",
                    },
                  ])
                }
                className="text-gray-400 hover:text-black flex items-center gap-1"
                id="reset-chat-history"
              >
                <RefreshCw className="h-3 w-3" /> Clear Chat
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
