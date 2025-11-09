import { useLocation, useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";
import {
  Star,
  Wifi,
  Utensils,
  Car,
  Dumbbell,
  Tv,
  Coffee,
} from "lucide-react";
import { Room360View } from "../components/Room360View";

// 🆕 Added imports
import { useState } from "react";
import { BookingDialog } from "../components/BookingDialog";

export function HotelDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  // 🏨 Get room data passed from App.tsx
  const room = location.state?.room;

  // 🆕 Dialog state
  const [openDialog, setOpenDialog] = useState(false);

  if (!room) {
    return (
      <div className="flex flex-col items-center justify-center h-screen">
        <h2 className="text-2xl font-semibold mb-4">No room selected</h2>
        <Button onClick={() => navigate("/")}>Go Back</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 🏞️ Hero Image */}
      <div className="relative h-[400px] w-full overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-8 text-white">
          <h1 className="text-4xl font-bold">{room.name}</h1>
          <p className="text-lg text-gray-200">{room.description}</p>
        </div>
      </div>

      {/* 🧾 Details */}
      <div className="container mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Room Overview */}
          <Card className="shadow-sm border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Room Overview</h2>
              <ul className="space-y-2 text-muted-foreground">
                <li>👥 Capacity: {room.capacity} guests</li>
                <li>📐 Size: {room.size} m²</li>
                <li>💰 Price: ₹{room.price} / night</li>
                <li>📍 Location: {room.location}</li>
                <li>🏷️ Category: {room.category}</li>
              </ul>
            </CardContent>
          </Card>

          {/* 🌀 360° Room View */}
          <Card className="shadow-sm border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">360° Room View</h2>
              <Room360View imageUrl="https://pannellum.org/images/alma.jpg" />
            </CardContent>
          </Card>

          {/* 🗺️ Google Map Embed */}
          <Card className="shadow-sm border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Location Map</h2>
              <div className="w-full h-[400px] rounded-lg overflow-hidden shadow-md border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14843.23974912011!2d70.69307314936394!3d21.554285833673937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39580c151cf2b115%3A0x3e11ebe27a46e39d!2sBhesan%2C%20Gujarat%20362020!5e0!3m2!1sen!2sin!4v1762098911074!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Hotel Location"
                ></iframe>
              </div>
            </CardContent>
          </Card>

          {/* Amenities */}
          <Card className="shadow-sm border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[
                  "Free Wi-Fi",
                  "Breakfast",
                  "Parking",
                  "Gym",
                  "TV",
                  "Coffee Maker",
                ].map((a, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 border rounded-lg p-2 bg-white shadow-sm hover:shadow-md transition"
                  >
                    {i === 0 && <Wifi className="w-4 h-4 text-primary" />}
                    {i === 1 && <Utensils className="w-4 h-4 text-primary" />}
                    {i === 2 && <Car className="w-4 h-4 text-primary" />}
                    {i === 3 && <Dumbbell className="w-4 h-4 text-primary" />}
                    {i === 4 && <Tv className="w-4 h-4 text-primary" />}
                    {i === 5 && <Coffee className="w-4 h-4 text-primary" />}
                    <span>{a}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Reviews */}
          <Card className="shadow-sm border">
            <CardContent className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Customer Reviews</h2>
              <div className="space-y-4">
                <div className="border p-3 rounded-md bg-white shadow-sm">
                  <p className="font-medium">Om Vyas</p>
                  <div className="flex items-center gap-1 text-yellow-500">
                    {[1, 2, 3, 4, 5].map((_, i) => (
                      <Star key={i} size={14} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mt-1">
                    Excellent stay! Room was clean and view was amazing.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right: Booking card */}
        <Card className="shadow-md border sticky top-24 h-fit">
          <CardContent className="p-6 space-y-4">
            <h2 className="text-2xl font-semibold">₹{room.price} / night</h2>
            <p className="text-muted-foreground">Includes taxes and fees</p>

            {/* 🆕 Open Booking Dialog */}
            <Button
              className="w-full text-lg py-6"
              onClick={() => setOpenDialog(true)}
            >
              Continue Booking
            </Button>

            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate("/")}
            >
              Back to Rooms
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* 🆕 Booking Dialog Component */}
      <BookingDialog
        open={openDialog}
        onOpenChange={setOpenDialog}
        selectedRoom={{
          name: room.name,
          capacity: room.capacity,
          pricePerGuest: room.price,
        }}
      />
    </div>
  );
}
