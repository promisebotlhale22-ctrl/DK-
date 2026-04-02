import { motion } from "motion/react";
import { Phone, Instagram, MapPin, Clock, Star, CheckCircle2, ArrowRight, Zap } from "lucide-react";

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 glass py-4 px-6 md:px-12 flex justify-between items-center">
    <div className="flex items-center gap-2">
      <span className="font-serif text-2xl font-bold tracking-tighter text-gold">ONYX & NUDE</span>
    </div>
    <div className="hidden md:flex gap-8 text-sm font-medium tracking-widest uppercase">
      <a href="#services" className="hover:text-gold transition-colors">Services</a>
      <a href="#gallery" className="hover:text-gold transition-colors">Gallery</a>
      <a href="#location" className="hover:text-gold transition-colors">Location</a>
    </div>
    <a 
      href="https://wa.me/26774280125" 
      className="bg-gold text-onyx px-6 py-2 rounded-full font-bold text-sm hover:scale-105 transition-transform flex items-center gap-2"
    >
      <Phone size={16} />
      BOOK NOW
    </a>
  </nav>
);

const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
    {/* Background Decorations */}
    <div className="absolute top-1/4 -left-20 w-96 h-96 bg-burgundy/20 rounded-full blur-[120px]" />
    <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-gold/10 rounded-full blur-[120px]" />
    
    <div className="container mx-auto px-6 relative z-10 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-gold/30 bg-gold/5 text-gold text-xs font-bold tracking-[0.2em] uppercase mb-6">
          <Zap size={12} />
          Limited Slots Available Today
        </div>
        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl mb-6 leading-tight">
          Bold. Sexy.<br />
          <span className="italic text-gold">Flawless.</span>
        </h1>
        <p className="text-nude/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light leading-relaxed">
          The ultimate nail destination in Gaborone. We don't just do nails; we craft confidence. Step into luxury, leave with a statement.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button className="w-full sm:w-auto bg-white text-onyx px-10 py-4 rounded-full font-bold text-lg hover:bg-gold hover:text-onyx transition-all duration-300 shadow-xl shadow-white/5">
            Book My Session
          </button>
          <button className="w-full sm:w-auto glass border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300">
            View Designs
          </button>
        </div>
      </motion.div>
    </div>
    
    {/* Floating Image Previews (Visual Inspiration) */}
    <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 opacity-50 hover:opacity-100 transition-opacity duration-500">
       <div className="w-24 h-32 rounded-lg overflow-hidden border border-white/10 rotate-[-10deg]">
          <img src="input_file_0.png" alt="Nail Art" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
       </div>
       <div className="w-24 h-32 rounded-lg overflow-hidden border border-white/10 translate-y-[-20px]">
          <img src="input_file_1.png" alt="Nail Art" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
       </div>
       <div className="w-24 h-32 rounded-lg overflow-hidden border border-white/10 rotate-[10deg]">
          <img src="input_file_2.png" alt="Nail Art" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
       </div>
    </div>
  </section>
);

const Services = () => (
  <section id="services" className="py-24 bg-black/50">
    <div className="container mx-auto px-6">
      <div className="text-center mb-16">
        <h2 className="font-serif text-4xl md:text-5xl mb-4">The Menu</h2>
        <p className="text-nude/60 uppercase tracking-widest text-sm">Premium Artistry • Affordable Luxury</p>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {/* Hands */}
        <motion.div 
          whileHover={{ y: -10 }}
          className="glass p-8 rounded-3xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="text-6xl font-serif">01</span>
          </div>
          <h3 className="text-2xl font-serif mb-2">Signature Hands</h3>
          <p className="text-nude/60 mb-6 text-sm">Custom shapes, flawless cuticles, and trendsetting art that turns heads.</p>
          <div className="text-4xl font-bold text-gold mb-6">P100</div>
          <ul className="space-y-3 mb-8 text-sm text-nude/80">
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> Gel/Acrylic Application</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> Custom Art Included</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> High-Gloss Finish</li>
          </ul>
          <button className="w-full py-3 rounded-xl border border-white/10 hover:bg-white hover:text-onyx transition-all font-bold">Select Service</button>
        </motion.div>

        {/* Feet */}
        <motion.div 
          whileHover={{ y: -10 }}
          className="glass p-8 rounded-3xl relative overflow-hidden group"
        >
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="text-6xl font-serif">02</span>
          </div>
          <h3 className="text-2xl font-serif mb-2">Luxe Feet</h3>
          <p className="text-nude/60 mb-6 text-sm">Treat your feet to the royal treatment. Clean, sharp, and perfectly polished.</p>
          <div className="text-4xl font-bold text-gold mb-6">P80</div>
          <ul className="space-y-3 mb-8 text-sm text-nude/80">
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> Deep Clean & Prep</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> Callus Treatment</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> Long-Lasting Shine</li>
          </ul>
          <button className="w-full py-3 rounded-xl border border-white/10 hover:bg-white hover:text-onyx transition-all font-bold">Select Service</button>
        </motion.div>

        {/* Combo */}
        <motion.div 
          whileHover={{ y: -10 }}
          className="glass p-8 rounded-3xl relative overflow-hidden group border-gold/50 bg-gold/5"
        >
          <div className="absolute -top-2 -right-2 bg-gold text-onyx px-4 py-1 rounded-bl-xl font-bold text-[10px] uppercase tracking-tighter">
            Best Value
          </div>
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <span className="text-6xl font-serif">03</span>
          </div>
          <h3 className="text-2xl font-serif mb-2">The Full Glow</h3>
          <p className="text-nude/60 mb-6 text-sm">The ultimate transformation. Hands and feet done to perfection.</p>
          <div className="text-4xl font-bold text-gold mb-6">P200</div>
          <ul className="space-y-3 mb-8 text-sm text-nude/80">
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> Full Hand Artistry</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> Deluxe Pedicure</li>
            <li className="flex items-center gap-2"><CheckCircle2 size={14} className="text-gold" /> Complimentary Hand Massage</li>
          </ul>
          <button className="w-full py-3 rounded-xl bg-gold text-onyx hover:bg-white transition-all font-bold">Book Combo Now</button>
        </motion.div>
      </div>
    </div>
  </section>
);

const WhyUs = () => (
  <section className="py-24 relative overflow-hidden">
    <div className="container mx-auto px-6">
      <div className="grid lg:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="font-serif text-4xl md:text-5xl mb-8 leading-tight">
            Why settle for basic when you can have <span className="text-gold italic">extraordinary?</span>
          </h2>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-burgundy/30 flex items-center justify-center shrink-0 border border-burgundy/50">
                <Star className="text-gold" size={20} />
              </div>
              <div>
                <h4 className="text-xl font-serif mb-2">Trendsetting Designs</h4>
                <p className="text-nude/60 text-sm">From 3D charms to hand-painted masterpieces, we stay ahead of the curve.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-burgundy/30 flex items-center justify-center shrink-0 border border-burgundy/50">
                <CheckCircle2 className="text-gold" size={20} />
              </div>
              <div>
                <h4 className="text-xl font-serif mb-2">Medical-Grade Hygiene</h4>
                <p className="text-nude/60 text-sm">Your safety is our priority. All tools are sterilized to the highest standards.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-12 h-12 rounded-full bg-burgundy/30 flex items-center justify-center shrink-0 border border-burgundy/50">
                <Clock className="text-gold" size={20} />
              </div>
              <div>
                <h4 className="text-xl font-serif mb-2">Fast & Professional</h4>
                <p className="text-nude/60 text-sm">Located at the Bus Rank for your convenience. High-end results without the wait.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="relative">
          <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 relative z-10">
            <img src="input_file_3.png" alt="Artistic Detail" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-gold/30 rounded-3xl z-0" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass p-6 rounded-2xl z-20 text-center min-w-[200px]">
            <div className="text-3xl font-bold text-gold">500+</div>
            <div className="text-[10px] uppercase tracking-widest text-nude/60">Happy Clients</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const Gallery = () => (
  <section id="gallery" className="py-24 bg-onyx">
    <div className="container mx-auto px-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
        <div>
          <h2 className="font-serif text-4xl md:text-5xl mb-4">The Lookbook</h2>
          <p className="text-nude/60 uppercase tracking-widest text-sm italic">"I NEED these nails"</p>
        </div>
        <div className="flex gap-2">
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-tighter">#Stiletto</span>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-tighter">#NudeLuxury</span>
          <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] uppercase tracking-tighter">#GoldAccents</span>
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {["input_file_0.png", "input_file_1.png", "input_file_2.png", "input_file_3.png", "input_file_4.png"].map((src, i) => (
          <motion.div 
            key={i}
            whileHover={{ scale: 1.02 }}
            className="aspect-[3/4] rounded-2xl overflow-hidden border border-white/10 group relative"
          >
            <img 
              src={src} 
              alt={`Nail Design ${i}`} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-onyx/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
              <p className="text-xs font-bold tracking-widest uppercase text-gold">View Details</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const Location = () => (
  <section id="location" className="py-24 bg-burgundy/10">
    <div className="container mx-auto px-6">
      <div className="glass rounded-[40px] p-8 md:p-16 flex flex-col md:flex-row gap-12 items-center">
        <div className="flex-1">
          <div className="inline-block p-3 rounded-2xl bg-gold/10 text-gold mb-6">
            <MapPin size={32} />
          </div>
          <h2 className="font-serif text-4xl mb-6">Find Us in the Heart of Gaborone</h2>
          <p className="text-nude/80 text-lg mb-8 leading-relaxed">
            Conveniently located at the <span className="text-white font-bold">Bus Rank / Station</span>. Whether you're commuting or shopping, premium beauty is just a few steps away.
          </p>
          <div className="space-y-4 mb-10">
            <div className="flex items-center gap-4 text-nude/60">
              <CheckCircle2 size={18} className="text-gold" />
              <span>Easy Access for Commuters</span>
            </div>
            <div className="flex items-center gap-4 text-nude/60">
              <CheckCircle2 size={18} className="text-gold" />
              <span>Walk-ins Always Welcome</span>
            </div>
            <div className="flex items-center gap-4 text-nude/60">
              <CheckCircle2 size={18} className="text-gold" />
              <span>Perfect for Busy Professionals</span>
            </div>
          </div>
          <button className="flex items-center gap-2 text-gold font-bold hover:gap-4 transition-all">
            Get Directions <ArrowRight size={20} />
          </button>
        </div>
        <div className="w-full md:w-1/2 aspect-video rounded-3xl overflow-hidden border border-white/10 grayscale">
           {/* Placeholder for Map */}
           <div className="w-full h-full bg-white/5 flex items-center justify-center flex-col gap-4">
              <MapPin size={48} className="text-gold/50" />
              <p className="text-nude/40 text-sm uppercase tracking-widest">Gaborone Bus Rank</p>
           </div>
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-24">
    <div className="container mx-auto px-6">
      <h2 className="font-serif text-3xl text-center mb-16">What the Queens Say</h2>
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { name: "Thabo M.", text: "Best nails in Gabs! The attention to detail is insane. I felt like a celebrity leaving the station." },
          { name: "Lerato K.", text: "Fast, professional, and so sexy. The burgundy edges are my new personality. Highly recommend!" },
          { name: "Mpho S.", text: "Found my forever nail tech. The hygiene standards are top-notch and the designs are pure art." }
        ].map((t, i) => (
          <div key={i} className="glass p-8 rounded-2xl italic text-nude/80 relative">
            <div className="absolute -top-4 left-8 text-6xl text-gold/20 font-serif">“</div>
            <p className="mb-6 relative z-10">{t.text}</p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gold/20" />
              <span className="font-bold text-white not-italic text-sm">{t.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="py-12 border-t border-white/5">
    <div className="container mx-auto px-6 text-center">
      <span className="font-serif text-2xl font-bold tracking-tighter text-gold mb-8 block">ONYX & NUDE</span>
      <div className="flex justify-center gap-6 mb-8">
        <a href="#" className="text-nude/60 hover:text-gold transition-colors"><Instagram size={20} /></a>
        <a href="tel:+26774280125" className="text-nude/60 hover:text-gold transition-colors"><Phone size={20} /></a>
      </div>
      <p className="text-nude/40 text-xs uppercase tracking-widest">
        © 2024 Onyx & Nude Nail Bar Gaborone. All Rights Reserved.
      </p>
    </div>
  </footer>
);

const BookingCTA = () => (
  <section className="py-24 bg-gradient-to-b from-onyx to-burgundy/20">
    <div className="container mx-auto px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto"
      >
        <h2 className="font-serif text-5xl md:text-7xl mb-8">Ready to turn heads?</h2>
        <p className="text-nude/80 text-xl mb-12 font-light">
          Slots fill up fast. Secure your spot now and experience the luxury you deserve.
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          <a 
            href="https://wa.me/26774280125" 
            className="bg-gold text-onyx px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform flex items-center justify-center gap-3 shadow-2xl shadow-gold/20"
          >
            <Phone size={24} />
            WhatsApp Booking
          </a>
        </div>
        <p className="mt-8 text-nude/40 text-sm uppercase tracking-widest">
          Response time: Under 5 minutes
        </p>
      </motion.div>
    </div>
  </section>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-gold selection:text-onyx">
      <Navbar />
      <Hero />
      <Services />
      <WhyUs />
      <Gallery />
      <Testimonials />
      <Location />
      <BookingCTA />
      <Footer />
    </div>
  );
}
