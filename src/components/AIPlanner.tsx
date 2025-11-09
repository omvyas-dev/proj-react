import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Send, Compass, Hotel } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function AIPlanner() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState<{ role: "user" | "bot"; text: string }[]>([
    { role: "bot", text: "👋 Hi! I'm your AI trip planner. Tell me any destination and how many days you’ll stay." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // 🧠 Generate trip plan dynamically
  const generatePlan = async (query: string) => {
    setLoading(true);
    try {
      const lower = query.toLowerCase();
      const daysMatch = lower.match(/\d+/);
      const days = daysMatch ? parseInt(daysMatch[0]) : 3;

      // 1️⃣ Extract place name
      const place = lower.replace(/\d+|\bday(s)?\b|plan|trip|to|in/g, "").trim();

      if (!place) return "Please tell me a place, e.g., 'Plan 3 days in Goa'.";

      // 2️⃣ Get location coordinates from OpenStreetMap
      const geoRes = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(place)}`
      );
      const geoData = await geoRes.json();
      if (!geoData.length) return `I couldn’t find ${place}. Try another name.`;

      const { lat, lon, display_name } = geoData[0];

      // 3️⃣ Get nearby attractions from Wikipedia
      const wikiRes = await fetch(
        `https://en.wikipedia.org/w/api.php?action=query&list=geosearch&gscoord=${lat}|${lon}&gsradius=10000&gslimit=10&format=json&origin=*`
      );
      const wikiData = await wikiRes.json();
      const spots = wikiData.query?.geosearch?.map((s: any) => s.title) || [];

      // 4️⃣ Build itinerary dynamically
      let plan = `🗺️ Here's a ${days}-day trip plan for **${display_name}**:\n`;
      if (spots.length === 0) {
        plan += `I couldn’t find popular spots nearby, but you can explore local culture and markets!`;
      } else {
        for (let i = 1; i <= days; i++) {
          const placeName = spots[(i - 1) % spots.length];
          plan += `\n🌞 Day ${i}: Visit ${placeName} — enjoy local attractions, food, and sightseeing.`;
        }
      }

      plan += `\n\n🏨 Recommended Hotel: Premium Stay near ${place}`;
      plan += `\n\nWould you like to book this hotel now?`;

      return plan;
    } catch (err) {
      console.error(err);
      return "⚠️ Something went wrong. Try again later.";
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMsg = { role: "user" as const, text: input };
    setMessages((prev) => [...prev, userMsg]);
    const reply = await generatePlan(input);
    setMessages((prev) => [...prev, { role: "bot", text: reply }]);
    setInput("");
  };

  const handleBookNow = () => {
    navigate("/hotel-details", {
      state: {
        room: {
          name: "AI-Planned Stay",
          price: 399,
          capacity: 3,
          size: 40,
          description: "Comfortable stay near your destination with breakfast included.",
          image: "https://images.unsplash.com/photo-1576678927484-cc907957088c?w=1080&q=80",
          location: "User Destination",
          category: "3-star",
        },
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center py-10">
      <Card className="w-full max-w-2xl shadow-md border">
        <CardContent className="p-6">
          <h1 className="text-2xl font-semibold mb-4 flex items-center gap-2">
            <Compass className="text-primary" /> AI Trip Planner
          </h1>

          <div className="h-[60vh] overflow-y-auto border rounded-lg p-4 bg-white space-y-4">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`rounded-xl px-4 py-2 max-w-[75%] whitespace-pre-line ${
                    m.role === "user"
                      ? "bg-primary text-white"
                      : "bg-gray-100 text-gray-800"
                  }`}
                >
                  {m.text}
                  {m.text.includes("Would you like to book") && (
                    <div className="mt-2 flex gap-2">
                      <Button size="sm" onClick={handleBookNow}>
                        <Hotel className="w-4 h-4 mr-1" /> Book Now
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && <p className="text-gray-400 text-sm">⏳ Planning your trip...</p>}
          </div>

          <div className="flex gap-2 mt-4">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., Plan 4 days in Manali"
              className="flex-1"
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <Button onClick={handleSend} disabled={loading}>
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
