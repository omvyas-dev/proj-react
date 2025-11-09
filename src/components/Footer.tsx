import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="mb-4 text-primary-foreground">Grand Vista Hotel</h3>
            <p className="text-primary-foreground/80">
              Experience luxury and comfort in the heart of the city.
            </p>
          </div>
          
          <div>
            <h4 className="mb-4 text-primary-foreground">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#rooms" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Rooms</a></li>
              <li><a href="#amenities" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Amenities</a></li>
              <li><a href="#reviews" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Reviews</a></li>
              <li><a href="#contact" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4 text-primary-foreground">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <MapPin className="w-4 h-4" />
                <span>123 Luxury Ave, City, ST 12345</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Phone className="w-4 h-4" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/80">
                <Mail className="w-4 h-4" />
                <span>info@grandvista.com</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="mb-4 text-primary-foreground">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-primary-foreground/10 rounded-full flex items-center justify-center hover:bg-primary-foreground/20 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 pt-8 text-center text-primary-foreground/60">
          <p>&copy; 2025 Grand Vista Hotel. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
