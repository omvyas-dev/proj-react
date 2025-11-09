import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Search } from "lucide-react";

interface BookingBarProps {
  onSearch?: (query: string) => void;
}

export function BookingBar({ onSearch }: BookingBarProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearch = () => {
    if (onSearch) onSearch(searchQuery.trim());
  };

  return (
    <div className="container mx-auto px-4 -mt-16 relative z-10">
      <Card className="p-6 shadow-xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
          <div className="md:col-span-3 space-y-2">
            <label className="text-muted-foreground">Search Destination or Hotel Type</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="e.g. Udaipur, 3-star, luxury, beach resort..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-input-background"
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              />
            </div>
          </div>

          <div>
            <Button className="w-full gap-2" onClick={handleSearch}>
              <Search className="w-4 h-4" />
              Search
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
}
