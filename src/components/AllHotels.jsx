import { useState } from "react";
import { useNavigate } from "react-router-dom";
import hotelsData from "../components/hotels.json";
import { RoomCard } from "../components/RoomCard";
import { BookingBar } from "../components/BookingBar";
import { Button } from "../components/ui/button";

export function AllHotels() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = hotelsData.filter((room) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      (room.name || "").toLowerCase().includes(q) ||
      (room.location || "").toLowerCase().includes(q) ||
      (room.category || "").toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container mx-auto px-6">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">All Available Hotels</h1>
          <Button variant="outline" onClick={() => navigate("/")}>
            Back to Home
          </Button>
        </div>

        <BookingBar onSearch={(q) => setSearchQuery(q)} />

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
            {filtered.map((room) => (
              <RoomCard
                key={room.name}
                {...room}
                onBookNow={() => navigate("/hotel-details", { state: { room } })}
              />
            ))}
          </div>
        ) : (
          <p className="text-center text-muted-foreground mt-10">
            No hotels found for “{searchQuery}”
          </p>
        )}
      </div>
    </div>
  );
}
