import { Card, CardContent } from "./ui/card";
import { motion } from "framer-motion";
import {
  Wifi,
  Coffee,
  Dumbbell,
  Utensils,
  Car,
  Waves,
  Shield,
  Clock,
  Bath,
  BedDouble,
  Snowflake,
  Tv,
  Leaf,
  Wine,
  Users,
  Sun,
} from "lucide-react";

export function Amenities() {
  const amenities = [
    {
      icon: Wifi,
      name: "High-Speed WiFi",
      description: "Seamless internet access in all areas of the hotel.",
      image: "/images/amenities/wifi.jpg",
    },
    {
      icon: Coffee,
      name: "24/7 Room Service",
      description: "Savor gourmet meals delivered straight to your room.",
      image: "/images/amenities/roomservice.jpg",
    },
    {
      icon: Dumbbell,
      name: "Fitness Studio",
      description: "State-of-the-art gym with personal trainers and yoga sessions.",
      image: "/images/amenities/gym.jpg",
    },
    {
      icon: Utensils,
      name: "Fine Dining",
      description: "Global cuisine crafted by top chefs with ambient lighting.",
      image: "/images/amenities/restaurant.jpg",
    },
    {
      icon: Waves,
      name: "Infinity Pool",
      description: "Skyline infinity pool with panoramic city views.",
      image: "/images/amenities/pool.jpg",
    },
    {
      icon: Shield,
      name: "24/7 Security",
      description: "Advanced CCTV and biometric access for your safety.",
      image: "/images/amenities/security.jpg",
    },
    {
      icon: Car,
      name: "Valet Parking",
      description: "Complimentary valet service and secure parking spaces.",
      image: "/images/amenities/parking.jpg",
    },
    {
      icon: Clock,
      name: "Concierge Service",
      description: "Dedicated staff ready to make your stay seamless and special.",
      image: "/images/amenities/concierge.jpg",
    },
    {
      icon: Bath,
      name: "Luxury Spa",
      description: "Rejuvenating massages and wellness treatments.",
      image: "/images/amenities/spa.jpg",
    },
    {
      icon: BedDouble,
      name: "Premium Bedding",
      description: "Feather-soft duvets and memory foam pillows for deep sleep.",
      image: "/images/amenities/bed.jpg",
    },
    {
      icon: Tv,
      name: "Smart TV",
      description: "Stream Netflix, Prime, or YouTube directly from your suite.",
      image: "/images/amenities/tv.jpg",
    },
    {
      icon: Snowflake,
      name: "Air Conditioning",
      description: "Climate-controlled comfort in every corner.",
      image: "/images/amenities/ac.jpg",
    },
    {
      icon: Leaf,
      name: "Eco-Friendly Design",
      description: "Sustainable architecture and green energy systems.",
      image: "/images/amenities/eco.jpg",
    },
    {
      icon: Wine,
      name: "Bar & Lounge",
      description: "Curated wine and cocktail selections with live music.",
      image: "/images/amenities/bar.jpg",
    },
    {
      icon: Users,
      name: "Conference Halls",
      description: "Spacious meeting rooms equipped with the latest technology.",
      image: "/images/amenities/conference.jpg",
    },
    {
      icon: Sun,
      name: "Private Balcony",
      description: "Enjoy your morning coffee with stunning sunrise views.",
      image: "/images/amenities/balcony.jpg",
    },
  ];

  return (
    <section
      id="amenities"
      className="py-28 bg-gradient-to-b from-gray-50 via-white to-gray-100 overflow-hidden"
    >
      <motion.div
        className="container mx-auto px-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-bold mb-4 text-gray-900 tracking-tight"
          >
            World-Class Amenities
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-gray-600 max-w-2xl mx-auto text-lg"
          >
            Discover facilities that redefine comfort, luxury, and elegance —
            each designed to elevate your stay to perfection.
          </motion.p>
        </div>

        {/* Amenity Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10"
          initial="hidden"
          whileInView="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1 } },
          }}
        >
          {amenities.map((amenity, index) => {
            const Icon = amenity.icon;
            return (
              <motion.div
                key={amenity.name}
                variants={{
                  hidden: { opacity: 0, y: 50, scale: 0.9 },
                  visible: { opacity: 1, y: 0, scale: 1 },
                }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                whileHover={{
                  scale: 1.05,
                  rotateX: 5,
                  rotateY: -5,
                  transition: { duration: 0.4 },
                }}
              >
                <Card className="overflow-hidden shadow-sm hover:shadow-2xl bg-white rounded-3xl border-none relative group transition-all duration-500">
                  {/* Background Image with Overlay */}
                  <div className="relative h-44 overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-cover bg-center group-hover:scale-110 transition-transform duration-700"
                      style={{ backgroundImage: `url(${amenity.image})` }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-80 group-hover:opacity-70 transition-opacity"></div>
                  </div>

                  {/* Content */}
                  <CardContent className="pt-6 pb-8 text-center relative z-10">
                    <motion.div
                      className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-all"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.8 }}
                    >
                      <Icon className="w-7 h-7 text-primary" />
                    </motion.div>
                    <h4 className="text-lg font-semibold mb-2 text-gray-900">
                      {amenity.name}
                    </h4>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {amenity.description}
                    </p>
                  </CardContent>

                  {/* Floating Shine Effect */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700"></div>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </motion.div>
    </section>
  );
}
