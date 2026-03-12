import { useState } from "react";
import { motion } from "framer-motion";
import { Star, MapPin } from "lucide-react";
import heroImg from "@/assets/hero-hotel.jpg";

const HeroSection = () => {
  const [loaded, setLoaded] = useState(false);

  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-primary">
      <img
        src={heroImg}
        alt="Washington Hotel Bole Atlas — 4-star hotel in Addis Ababa"
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        onLoad={() => setLoaded(true)}
      />
      <div className="absolute inset-0 bg-gradient-hero" />
      
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-1 mb-4">
            {[...Array(4)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-gold text-gold" />
            ))}
            <span className="ml-2 text-cream/80 font-body text-sm">4-Star Hotel · 410+ Reviews</span>
          </div>
          
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-cream mb-4 tracking-tight">
            Washington Hotel
          </h1>
          <p className="font-display text-xl md:text-2xl text-gold-light italic mb-2">
            Bole Atlas, Addis Ababa
          </p>
          <div className="flex items-center justify-center gap-2 text-cream/70 text-sm mb-3">
            <MapPin className="w-4 h-4" />
            <span className="font-body">Cape Verde Street, Bole Sub City, Wereda 3</span>
          </div>
          <p className="font-body text-cream/60 text-sm mb-8">
            79 Rooms & Suites · Restaurant · Rooftop Terrace · Spa · Fitness Center
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a
            href="#rooms"
            className="bg-gradient-gold px-8 py-4 rounded-lg font-body font-semibold text-primary tracking-wide hover:opacity-90 transition-opacity"
          >
            Book Your Stay
          </a>
          <a
            href="tel:+251116392239"
            className="border border-cream/30 px-8 py-4 rounded-lg font-body font-medium text-cream hover:bg-cream/10 transition-colors"
          >
            Call +251 11 639 2239
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-cream/40 rounded-full flex justify-center">
          <div className="w-1.5 h-3 bg-cream/60 rounded-full mt-2 animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
