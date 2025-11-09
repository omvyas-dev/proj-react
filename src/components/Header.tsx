import { Button } from "./ui/button";
import { Menu, Phone } from "lucide-react";
import { useEffect, useState } from "react";
import { LoginDialog } from "./LoginDialog";
import { SignupDialog } from "./SignupDialog";

interface HeaderProps {
  onBookNow?: () => void;
}

export function Header({ onBookNow }: HeaderProps) {
  const [loginOpen, setLoginOpen] = useState(false);
  const [signupOpen, setSignupOpen] = useState(false);
  const [userName, setUserName] = useState<string | null>(null); // logged-in user's email/name

  // Load user from localStorage
  useEffect(() => {
    const storedName = localStorage.getItem("userName");
    if (storedName) setUserName(storedName);
  }, []);

  // Logout
  const handleLogout = () => {
    setUserName(null);
    localStorage.removeItem("userName");
  };

  /* -------------------- 🆕 Cart / Bookings Feature -------------------- */
  const [bookings, setBookings] = useState<any[]>([]);
  const [showCart, setShowCart] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleViewCart = async () => {
    if (!userName) return alert("Please login first!");
    setLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/user-bookings?email=${userName}`);
      const data = await res.json();
      if (data.success) {
        setBookings(data.bookings);
        setShowCart(true);
      } else {
        alert("No bookings found for this user.");
      }
    } catch (err) {
      console.error("❌ Failed to fetch bookings:", err);
      alert("Error fetching bookings.");
    } finally {
      setLoading(false);
    }
  };
  /* -------------------------------------------------------------------- */

  return (
    <header className="bg-white border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Left side: logo + nav */}
          <div className="flex items-center gap-8">
            <h1 className="text-primary font-semibold text-lg">Grand Vista Hotel</h1>
            <nav className="hidden md:flex gap-6">
              <a href="#rooms" className="text-foreground hover:text-primary transition-colors">
                Rooms
              </a>
              <a href="#amenities" className="text-foreground hover:text-primary transition-colors">
                Amenities
              </a>
              <a href="#reviews" className="text-foreground hover:text-primary transition-colors">
                Reviews
              </a>
              <a href="#contact" className="text-foreground hover:text-primary transition-colors">
                Contact
              </a>
            </nav>
          </div>

          {/* Right side: contact + auth + book */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="w-4 h-4" />
              <span>+1 (555) 123-4567</span>
            </div>

            {/* If user logged in */}
            {userName ? (
              <div className="flex items-center gap-3">
                <span className="font-medium text-primary">Welcome, {userName}</span>

                {/* 🆕 Cart button */}
                <Button variant="outline" onClick={handleViewCart}>
                  My Cart
                </Button>

                <Button variant="outline" onClick={handleLogout}>
                  Logout
                </Button>
              </div>
            ) : (
              // Otherwise show Login
              <Button variant="ghost" onClick={() => setLoginOpen(true)}>
                Login
              </Button>
            )}

            <Button onClick={onBookNow}>Book Now</Button>
          </div>

          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Login + Signup dialogs */}
      <LoginDialog
        open={loginOpen}
        onOpenChange={setLoginOpen}
        onLoginSuccess={(user) => {
          setUserName(user);
          localStorage.setItem("userName", user);
        }}
        onSignupClick={() => {
          setLoginOpen(false);
          setSignupOpen(true);
        }}
      />
      <SignupDialog open={signupOpen} onOpenChange={setSignupOpen} />

      {/* 🆕 Cart Modal */}
      {showCart && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-[90%] max-w-lg relative">
            <h2 className="text-xl font-semibold mb-4">My Cart (Bookings)</h2>

            {loading ? (
              <p>Loading your bookings...</p>
            ) : bookings.length > 0 ? (
              <ul className="space-y-3 max-h-80 overflow-y-auto">
                {bookings.map((b, i) => (
                  <li key={i} className="border p-3 rounded-md shadow-sm hover:bg-gray-50 transition">
                    <p><strong>Room:</strong> {b.room_name}</p>
                    <p><strong>Guests:</strong> {b.guests}</p>
                    <p><strong>Check-in:</strong> {new Date(b.check_in).toLocaleDateString()}</p>
                    <p><strong>Check-out:</strong> {new Date(b.check_out).toLocaleDateString()}</p>
                    <p><strong>Amount:</strong> ${b.amount}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground">No bookings found.</p>
            )}

            <Button className="mt-4" onClick={() => setShowCart(false)}>
              Close
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
