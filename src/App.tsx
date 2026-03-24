import React from 'react';
import { Scissors, User, Baby, Phone, MapPin, Instagram, Facebook, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

// --- Components ---

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/80 backdrop-blur-md border-b border-gold/20">
      <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
        <div className="text-2xl font-serif gold-text font-bold tracking-tighter">
          MAOR ASRAF
        </div>
        <div className="hidden md:flex gap-8 text-sm uppercase tracking-widest font-medium">
          <a href="#about" className="hover:text-gold transition-colors">קצת עליי</a>
          <a href="#services" className="hover:text-gold transition-colors">שירותים</a>
          <a href="#booking" className="hover:text-gold transition-colors">קביעת תור</a>
          <a href="#contact" className="hover:text-gold transition-colors">צור קשר</a>
        </div>
        <a 
          href="#booking" 
          className="px-6 py-2 border border-gold text-gold hover:bg-gold hover:text-black transition-all duration-300 text-sm font-bold gold-glow"
        >
          הזמן עכשיו
        </a>
      </div>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
          alt="Barber Shop Background" 
          className="w-full h-full object-cover opacity-40 scale-105"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-8xl font-serif mb-6 leading-tight">
            <span className="gold-foil">מאור אסרף</span> <br />
            <span className="gold-text">עיצוב שיער וזקן</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-10 font-light tracking-wide">
            אדר 4, אשדוד | המקצוענות שנפגשת עם הסטייל
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a 
              href="#booking" 
              className="px-10 py-4 gold-gradient text-black font-bold text-lg hover:scale-105 transition-transform gold-glow"
            >
              קביעת תור אונליין
            </a>
            <a 
              href="tel:0533313450" 
              className="px-10 py-4 border border-white/20 hover:border-gold/50 transition-colors font-bold text-lg"
            >
              חיוג מהיר
            </a>
          </div>
        </motion.div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-px h-12 bg-gradient-to-b from-gold to-transparent" />
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    { name: 'תספורת גברים', icon: <User className="w-6 h-6" />, desc: 'תספורת מותאמת אישית הכוללת חפיפה ועיצוב' },
    { name: 'תספורת ילדים', icon: <Baby className="w-6 h-6" />, desc: 'תספורת סבלנית ומקצועית לקטנטנים' },
    { name: 'עיצוב וסידור זקן', icon: <Scissors className="w-6 h-6" />, desc: 'עיצוב, דילול וסידור זקן עם תער ומגבת חמה' },
  ];

  return (
    <section id="services" className="py-24 bg-zinc-950/40 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 gold-foil">השירותים שלנו</h2>
          <div className="w-20 h-1 gold-gradient mx-auto" />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              whileHover={{ y: -10 }}
              className="p-8 border border-white/5 bg-black hover:border-gold/30 transition-all duration-500 group"
            >
              <div className="text-gold mb-6 group-hover:scale-110 transition-transform duration-500">
                {service.icon}
              </div>
              <h3 className="text-2xl mb-2">{service.name}</h3>
              <p className="text-gray-500 text-sm">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="py-24 bg-black">
      <div className="max-w-4xl mx-auto px-4 text-right">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl md:text-5xl mb-8 gold-foil">קצת עליי</h2>
          <div className="w-20 h-1 gold-gradient mb-10" />
          
          <div className="space-y-8">
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light">
              מאור אסרף – עיצוב שיער וזקן ברמה הגבוהה ביותר. ספר צעיר ומנוסה המתמחה בתספורות גברים וילדים, עם דגש על דיוק, סטייל אישי ומקצוענות ללא פשרות.
            </p>
            
            <div className="pt-6">
              <h3 className="text-2xl text-gold mb-6 font-bold">למה לבחור בי?</h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-4 justify-start flex-row-reverse">
                  <span className="text-gray-300 text-lg">שירות אישי, אדיב ומקצועי</span>
                  <div className="w-2 h-2 rounded-full bg-gold" />
                </li>
                <li className="flex items-center gap-4 justify-start flex-row-reverse">
                  <span className="text-gray-300 text-lg">חניה חינם וגישה נוחה בלב אשדוד</span>
                  <div className="w-2 h-2 rounded-full bg-gold" />
                </li>
                <li className="flex items-center gap-4 justify-start flex-row-reverse">
                  <span className="text-gray-300 text-lg">אווירה טובה ותוצאה מושלמת</span>
                  <div className="w-2 h-2 rounded-full bg-gold" />
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const Booking = () => {
  return (
    <section id="booking" className="py-24 bg-gradient-to-b from-zinc-950/40 to-black backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 gold-foil">קביעת תור אונליין</h2>
          <p className="text-gray-400">בחרו את השעה הנוחה לכם והבטיחו את מקומכם</p>
          <div className="w-20 h-1 gold-gradient mx-auto mt-4" />
        </div>
        
        <div className="flex justify-center p-4 md:p-8 bg-zinc-900/50 rounded-3xl border border-white/5">
          <div style={{ minWidth: '320px', width: '100%', maxWidth: '900px', height: '700px', overflow: 'hidden', borderRadius: '15px', backgroundColor: '#000', boxShadow: '0 20px 50px rgba(0,0,0,0.8)', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
            <iframe 
              src="https://calendly.com/shaiizraev/30min" 
              width="100%" 
              height="100%" 
              frameBorder="0"
              title="Calendly Booking"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer id="contact" className="bg-black pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-serif gold-foil mb-6">MAOR ASRAF</h3>
            <p className="text-gray-400 leading-relaxed">
              מספרת בוטיק המעניקה חווית טיפוח יוקרתית לגבר המודרני. שילוב של טכניקות קלאסיות עם עיצובים עכשוויים.
            </p>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest">צור קשר</h4>
            <ul className="space-y-4 text-gray-400">
              <li className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-gold" />
                <span>אדר 4, אשדוד</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-gold" />
                <span>053-331-3450</span>
              </li>
              <li className="flex items-center gap-3">
                <Instagram className="w-5 h-5 text-gold" />
                <span>@maor_asraf_hair</span>
              </li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-bold mb-6 text-white uppercase tracking-widest">שעות פתיחה</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex justify-between">
                <span>א' - ה'</span>
                <span>09:00 - 20:00</span>
              </li>
              <li className="flex justify-between">
                <span>יום ו'</span>
                <span>08:30 - 14:30</span>
              </li>
              <li className="flex justify-between text-gold">
                <span>יום ש'</span>
                <span>סגור</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-10 border-t border-white/5 text-center text-gray-600 text-sm">
          <p>© {new Date().getFullYear()} מאור אסרף - עיצוב שיער וזקן. כל הזכויות שמורות.</p>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/972533313450"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:shadow-[#25D366]/40 transition-shadow"
    >
      <svg 
        viewBox="0 0 24 24" 
        className="w-9 h-9 text-white fill-current"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    </motion.a>
  );
};

// --- Main App ---

export default function App() {
  return (
    <div className="rtl" dir="rtl">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <Booking />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
