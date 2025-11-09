import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Users, Maximize } from "lucide-react";
import { useState } from "react";
import { LoginDialog } from "./logindialog";
import { useNavigate } from "react-router-dom";

interface RoomCardProps {
  name: string;
  description: string;
  image: string;
  pricePerGuest: number;
  capacity: number;
  size: number;
  amenities: string[];
  popular?: boolean;
  isLoggedIn: boolean;
  setIsLoggedIn?: (loggedIn: boolean) => void;
  onBookNow: (room: { name: string; price: number; capacity: number }) => void;
}

export function RoomCard({
  name,
  description,
  image,
  pricePerGuest,
  capacity,
  size,
  amenities,
  popular,
  isLoggedIn,
  setIsLoggedIn,
  onBookNow,
}: RoomCardProps) {
  const [isLoginDialogOpen, setIsLoginDialogOpen] = useState(false);

  const handleBookNow = () => {
    if (isLoggedIn) {
      onBookNow({ name, price: pricePerGuest, capacity });
    } else {
      setIsLoginDialogOpen(true);
    }
  };

  const handleLoginSuccess = () => {
    setIsLoggedIn?.(true);
    setIsLoginDialogOpen(false);
    onBookNow({ name, price: pricePerGuest, capacity });
  };

  return (
    <div>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow w-full">
        <div className="relative">
          <ImageWithFallback src={image} alt={name} className="w-full h-64 object-cover" />
          {popular && <Badge className="absolute top-4 right-4 bg-primary text-primary-foreground">Most Popular</Badge>}
        </div>

        <CardHeader className="p-4">
          <h3 className="text-lg font-semibold">{name}</h3>
          <p className="text-muted-foreground text-sm">{description}</p>
        </CardHeader>

        <CardContent className="p-4 flex flex-wrap gap-4 text-muted-foreground">
          <div className="flex items-center gap-1"><Users className="w-4 h-4" /> {capacity} Guests</div>
          <div className="flex items-center gap-1"><Maximize className="w-4 h-4" /> {size} m²</div>
          <div className="flex flex-wrap gap-2">
            {amenities.map((a) => <Badge key={a} variant="secondary">{a}</Badge>)}
          </div>
        </CardContent>

        <CardFooter className="flex items-center justify-between border-t pt-4 px-4">
          <div>
            <p className="text-muted-foreground text-sm">From</p>
            <p className="text-primary font-semibold">₹{pricePerGuest} <span className="text-muted-foreground text-sm">/guest</span></p>
          </div>
          <Button onClick={handleBookNow}>Book Now</Button>
        </CardFooter>
      </Card>

      <LoginDialog open={isLoginDialogOpen} onOpenChange={setIsLoginDialogOpen} onLoginSuccess={handleLoginSuccess} />
    </div>
  );
}
