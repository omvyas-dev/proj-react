import { useState, useEffect, useRef } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { Button } from "./ui/button";
import { motion, AnimatePresence } from "framer-motion";

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: string; text: string }[]>([
    {
      role: "bot",
      text: "👋 Hi there! I'm your hotel assistant. How can I help you today?",
    },
  ]);
  const [input, setInput] = useState("");
  const chatRef = useRef<HTMLDivElement | null>(null);

  const getBotReply = (message: string) => {
    const lower = message.toLowerCase();
    if (lower.includes("hello") || lower.includes("hi"))
      return "Hello! 👋 How can I assist you today?";
    if (lower.includes("book") || lower.includes("reservation"))
      return "You can book rooms using the 'Book Now' button or from the room details page.";
    if (lower.includes("check-in"))
      return "Check-in is from 2:00 PM, and check-out is before 11:00 AM.";
    if (lower.includes("amenities") || lower.includes("facilities"))
      return "We offer free Wi-Fi, swimming pool, gym, and breakfast buffet! 🍳";
    if (lower.includes("location") || lower.includes("where"))
      return "We're located near the central market, close to all attractions 🏙️";
    if (lower.includes("contact") || lower.includes("phone"))
      return "You can reach us at +1 (555) 123-4567 📞";
    if (lower.includes("price") || lower.includes("cost"))
      return "Room prices start from ₹4999 per night, depending on the room type.";
    if (lower.includes("bye") || lower.includes("goodbye"))
      return "Goodbye! 👋 Have a wonderful day!";
    return "Hmm 🤔 I'm not sure about that. Try asking about bookings, check-in, or amenities!";
  };

  const sendMessage = () => {
    if (!input.trim()) return;
    const userMsg = { role: "user", text: input };
    const botMsg = { role: "bot", text: getBotReply(input) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  useEffect(() => {
    chatRef.current?.scrollTo({
      top: chatRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Button */}
      {!open ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
        >
          <Button
            onClick={() => setOpen(true)}
            className="rounded-full p-4 bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-transform"
          >
            <MessageCircle className="w-6 h-6" />
          </Button>
        </motion.div>
      ) : (
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, y: 60, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 60, scale: 0.9 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="w-80 h-[470px] rounded-2xl shadow-2xl overflow-hidden border border-gray-300 bg-gradient-to-br from-white via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 text-gray-900 dark:text-gray-100"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow">
                <h3 className="font-semibold tracking-wide">Hotel Assistant</h3>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setOpen(false)}
                  className="text-white hover:bg-white/20 rounded-full"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>

              {/* Chat Area */}
              <div
                ref={chatRef}
                className="flex-1 overflow-y-auto px-4 py-3 bg-gradient-to-b from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900"
              >
                <AnimatePresence>
                  {messages.map((m, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className={`flex mb-3 ${
                        m.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[75%] px-3 py-2 rounded-2xl text-sm shadow-md ${
                          m.role === "user"
                            ? "bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-br-none"
                            : "bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-bl-none border border-gray-200 dark:border-gray-600"
                        }`}
                      >
                        {m.text}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>

              {/* Input */}
              <div className="p-3 border-t bg-white dark:bg-gray-800 flex gap-2 items-center">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 border border-gray-300 dark:border-gray-600 rounded-xl px-3 py-2 text-sm bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-indigo-500 outline-none shadow-sm"
                  onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                />
                <Button
                  onClick={sendMessage}
                  className="p-2 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 text-white hover:scale-105 shadow-lg transition-transform"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
