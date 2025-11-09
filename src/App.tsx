import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { BookingBar } from "./components/BookingBar";
import { RoomCard } from "./components/RoomCard";
import { Amenities } from "./components/Amenities";
import { Reviews } from "./components/Reviews";
import { Footer } from "./components/Footer";
// IMPORTANT: Put the JSON file at src/data/hotels.json
import hotelsData from "./components/hotels.json";
import { AllHotels } from "./pages/AllHotels";

// Inside your <Routes>

type Room = {
  name: string;
  description?: string;
  image?: string;
  price: number;
  capacity: number;
  size?: number;
  amenities?: string[];
  popular?: boolean;
  location?: string;
  category?: string;
};

export default function App() {
  const navigate = useNavigate();

  const [selectedRoom, setSelectedRoom] = useState<
    | {
        name: string;
        price: number;
        capacity: number;
      }
    | undefined
  >();

  // ✅ Persistent login state
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);
  }, []);

  const handleSetLoggedIn = (loggedIn: boolean) => {
    setIsLoggedIn(loggedIn);
    if (loggedIn) localStorage.setItem("token", "true");
    else localStorage.removeItem("token");
  };

  // load rooms from imported JSON
  const [rooms, setRooms] = useState<Room[]>([]);

  useEffect(() => {
    // hotelsData is statically imported from src/data/hotels.json
    // ensure it matches the Room[] shape
    if (Array.isArray(hotelsData)) setRooms(hotelsData as Room[]);
    else setRooms([]);
  }, []);

  // Search handling
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filteredRooms = rooms.filter((room) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      (room.name || "").toLowerCase().includes(q) ||
      (room.location || "").toLowerCase().includes(q) ||
      (room.category || "").toLowerCase().includes(q)
    );
  });

  // Display rules:
  // - If no searchQuery: show popular hotels (max 3) unless showAll=true
  // - If user searched: show matches (max 10) unless showAll=true
  const DEFAULT_POPULAR_LIMIT = 3;
  const SEARCH_PREVIEW_LIMIT = 10;

  const displayRooms = (() => {
    if (!searchQuery.trim()) {
      const popular = rooms.filter((r) => r.popular);
      return showAll ? rooms : popular.slice(0, DEFAULT_POPULAR_LIMIT);
    } else {
      return showAll ? filteredRooms : filteredRooms.slice(0, SEARCH_PREVIEW_LIMIT);
    }
  })();

  const moreAvailable = (() => {
    if (!searchQuery.trim()) {
      // when no search, more is available if either there are > DEFAULT_POPULAR_LIMIT populars OR total rooms > shown
      const popularCount = rooms.filter((r) => r.popular).length;
      return showAll ? false : (popularCount > DEFAULT_POPULAR_LIMIT || rooms.length > displayRooms.length);
    } else {
      return showAll ? false : filteredRooms.length > SEARCH_PREVIEW_LIMIT;
    }
  })();

  // Redirect to HotelDetails on Book Now
  const handleBookNow = (room?: { name: string; price: number; capacity: number }) => {
    setSelectedRoom(room);
    navigate("/hotel-details", { state: { room } });
  };

  return (
    <div className="min-h-screen">
      {/* Header + Hero Section */}
      <Header onBookNow={() => handleBookNow()} />
      <Hero onBookNow={() => handleBookNow()} />

      {/* BookingBar with Search */}
      <BookingBar onSearch={(query) => {
        setSearchQuery(query);
        setShowAll(false); // reset showAll when new search starts
      }} />

      {/* Rooms Section */}
      <section id="rooms" className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-6">
            <h2 className="mb-4">Our Rooms & Suites</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from our selection of beautifully appointed rooms and suites.
            </p>
          </div>

          {filteredRooms.length > 0 ? (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {displayRooms.map((room) => (
                  <RoomCard
                    key={room.name}
                    {...room}
                    isLoggedIn={isLoggedIn}
                    setIsLoggedIn={handleSetLoggedIn}
                    onBookNow={() => handleBookNow(room)}
                    pricePerGuest={room.price}
                    />
                  ))}
              </div>

              {moreAvailable && (
                <div className="text-center mt-8">
    <button
      onClick={() => navigate("/all-hotels")}
      className="bg-primary text-white px-6 py-3 rounded-xl hover:bg-primary/90"
    >
      Show More
    </button>
  </div>
)}
            </>
          ) : (
            <p className="text-center text-muted-foreground">No results found for “{searchQuery}”</p>
          )}
        </div>
      </section>

      {/* Other Sections */}
      <Amenities />
      <Reviews />
      <Footer />

    </div>
  );
}
