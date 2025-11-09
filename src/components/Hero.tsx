import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Calendar, Users, ArrowRight } from "lucide-react";
import { ChatBot } from "./ChatBot";
import { useNavigate } from "react-router-dom"; // ✅ Correctly imported

interface HeroProps {
  onBookNow?: () => void;
}

export function Hero({ onBookNow }: HeroProps) {
  const navigate = useNavigate(); // ✅ Initialize navigate here

  return (
    <section className="relative h-[600px] overflow-hidden">
      <ImageWithFallback
        src="https://images.unsplash.com/photo-1634041441461-a1789d008830?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGV4dGVyaW9yfGVufDF8fHx8MTc2MDAzNDE5OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
        alt="Grand Vista Hotel"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      
      <div className="absolute inset-0 flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl text-white">
            <p className="mb-4 text-white/90">Welcome to Grand Vista</p>
            <h1 className="mb-6 text-white">Experience Luxury & Comfort</h1>
            <p className="mb-8 text-white/90">
              Discover the perfect blend of elegance and modern amenities in the heart of the city. 
              Your unforgettable stay begins here.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="gap-2" onClick={onBookNow}>
                Book Your Stay
                <ArrowRight className="w-4 h-4" />
              </Button>

              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 border-white/30 text-white hover:bg-white/20"
                onClick={() =>
                  document
                    .getElementById("rooms")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Explore Rooms
              </Button>

              {/* ✅ Now navigate works */}
              <Button
                onClick={() => navigate("/ai-planner")}
                className="bg-white text-black hover:bg-gray-200"
              >
                Try AI Travel Planner
              </Button>

              <ChatBot />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
