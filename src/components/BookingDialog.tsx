import { useState, useEffect } from "react";
import axios from "axios";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { AlertCircle } from "lucide-react";

export function BookingDialog({ open, onOpenChange, selectedRoom }) {
  const today = new Date().toISOString().split("T")[0];

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [guests, setGuests] = useState(selectedRoom?.capacity || 1);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(today);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setGuests(selectedRoom?.capacity || 1);
  }, [selectedRoom]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedRoom) return;

    const checkInDate = new Date(checkIn);
    const checkOutDate = new Date(checkOut);
    const currentDate = new Date(today);

    // Validation
    if (checkInDate < currentDate) {
      setError("Check-in date cannot be in the past.");
      return;
    }
    if (checkOutDate <= checkInDate) {
      setError("Check-out date must be after the check-in date.");
      return;
    }

    setError("");
    setLoading(true);

    const nights =
      (checkOutDate.getTime() - checkInDate.getTime()) / (1000 * 60 * 60 * 24);
    const totalAmount = nights * guests * selectedRoom.pricePerGuest;

    const bookingData = {
      name: `${firstName.trim()} ${lastName.trim()}`,
      email: email.trim(),
      phone: phone.trim(),
      roomName: selectedRoom.name,
      guests,
      amount: totalAmount,
      checkIn,
      checkOut,
    };

    try {
      // ✅ Send booking data to backend
      const response = await axios.post("http://localhost:5000/api/booking", bookingData);

      if (response.data.success) {
        alert("✅ Booking confirmed! Check your email for confirmation.");
        onOpenChange(false);
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
      } else {
        alert("⚠️ Booking saved, but email may not have been sent.");
      }
    } catch (err) {
      console.error("❌ Booking failed:", err.response?.data || err.message);
      alert("❌ Booking failed. Please check your server logs.");
    } finally {
      setLoading(false);
    }
  };

  const nights =
    (new Date(checkOut).getTime() - new Date(checkIn).getTime()) /
      (1000 * 60 * 60 * 24) || 1;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Complete Your Booking</DialogTitle>
          <DialogDescription>
            Fill in your details to confirm your reservation.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Booking Summary */}
          {selectedRoom && (
            <div className="bg-muted/30 p-4 rounded-lg">
              <h4 className="mb-3 font-semibold">Booking Summary</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Room Type:</span>
                  <span>{selectedRoom.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Guests:</span>
                  <span>{guests}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Nights:</span>
                  <span>{nights > 0 ? nights : "-"}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Amount:</span>
                  <span className="text-primary font-semibold">
                    ₹
                    {nights > 0
                      ? nights * selectedRoom.pricePerGuest * guests
                      : selectedRoom.pricePerGuest * guests}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Guest Information */}
          <div className="space-y-4">
            <h4 className="font-semibold">Guest Information</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="phone">Phone Number</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <Label htmlFor="guests">Number of Guests</Label>
              <Input
                id="guests"
                type="number"
                min={1}
                max={selectedRoom?.capacity || 4}
                value={guests}
                onChange={(e) => setGuests(Number(e.target.value))}
                required
              />
            </div>
          </div>

          {/* Booking Dates */}
          <div className="space-y-4">
            <h4 className="font-semibold">Booking Dates</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="checkIn">Check-In Date</Label>
                <Input
                  id="checkIn"
                  type="date"
                  value={checkIn}
                  min={today}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                />
              </div>
              <div>
                <Label htmlFor="checkOut">Check-Out Date</Label>
                <Input
                  id="checkOut"
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                />
              </div>
            </div>

            {error && (
              <div className="flex items-center gap-2 text-red-600 text-sm mt-1">
                <AlertCircle className="w-4 h-4" />
                <span>{error}</span>
              </div>
            )}
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button type="submit" className="flex-1" disabled={loading}>
              {loading ? "Processing..." : "Submit Booking"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
