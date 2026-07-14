import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Bot, User } from "lucide-react";

const quickReplies = [
  "Membership prices?",
  "Book a trial",
  "Trainer availability",
  "Gym hours",
];

const botResponses = {
  "membership prices?":
    "Our memberships start at Rs 5900/month. Quarterly is Rs 14900 (most popular) and Yearly is Rs 49900 (best value). Check the Membership page for full details!", 
  "book a trial":
    "You can book a free trial session through our Booking page. Would you like me to guide you there?",
  "trainer availability":
    "Our trainers are available from 6 AM to 10 PM daily. You can view all trainer profiles and book sessions on the Trainers page.",
  "gym hours":
    "We're open Monday-Friday 5 AM - 11 PM, Saturday-Sunday 6 AM - 10 PM. 24/7 access available with Yearly membership!",
  default:
    "Thanks for reaching out! For more details, please call us at +92 300 1234567 or email info@ironpulse.com. Our team is happy to help!",
};

export default function ChatSupport() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hi there! Welcome to IronPulse Gym. How can I help you today?",
      sender: "bot",
    },
  ]);
  const [input, setInput] = useState("");
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = (text = input) => {
    if (!text.trim()) return;

    const userMsg = { id: Date.now(), text, sender: "user" };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    const lowerText = text.toLowerCase();
    let response = botResponses.default;
    for (const key of Object.keys(botResponses)) {
      if (lowerText.includes(key)) {
        response = botResponses[key];
        break;
      }
    }

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, text: response, sender: "bot" },
      ]);
    }, 800);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="mb-4 w-80 sm:w-96 bg-[#111] border border-[#2a2a2a] rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-[#ff3b30] to-[#ff6b35] p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-sm">IronPulse Support</h3>
                  <p className="text-white/70 text-xs">Typically replies instantly</p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/80 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="h-80 overflow-y-auto p-4 space-y-4">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2 ${msg.sender === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                      msg.sender === "bot"
                        ? "bg-[#ff6b35]/20 text-[#ff6b35]"
                        : "bg-[#2a2a2a] text-white"
                    }`}
                  >
                    {msg.sender === "bot" ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  <div
                    className={`max-w-[75%] p-3 rounded-2xl text-sm ${
                      msg.sender === "bot"
                        ? "bg-[#1a1a1a] text-[#a0a0a0] rounded-tl-none"
                        : "bg-gradient-to-r from-[#ff3b30] to-[#ff6b35] text-white rounded-tr-none"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Replies */}
            <div className="px-4 pb-2 flex flex-wrap gap-2">
              {quickReplies.map((reply) => (
                <button
                  key={reply}
                  onClick={() => handleSend(reply)}
                  className="text-xs bg-[#1a1a1a] border border-[#2a2a2a] text-[#a0a0a0] px-3 py-1.5 rounded-full hover:border-[#ff6b35] hover:text-[#ff6b35] transition-colors"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-[#2a2a2a]">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSend()}
                  placeholder="Type a message..."
                  className="flex-1 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg px-4 py-2 text-sm text-white placeholder-[#a0a0a0] focus:border-[#ff6b35] focus:outline-none"
                />
                <button
                  onClick={() => handleSend()}
                  className="w-10 h-10 bg-gradient-to-r from-[#ff3b30] to-[#ff6b35] rounded-lg flex items-center justify-center text-white hover:shadow-[0_0_15px_rgba(255,107,53,0.4)] transition-shadow"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 bg-gradient-to-r from-[#ff3b30] to-[#ff6b35] rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(255,107,53,0.4)]"
      >
        {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
      </motion.button>
    </div>
  );
}

