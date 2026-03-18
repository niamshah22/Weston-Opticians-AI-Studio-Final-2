import React, { useEffect, useState } from 'react';
import { 
  Eye, 
  Calendar, 
  MapPin, 
  Clock, 
  Phone, 
  Mail, 
  Star, 
  ChevronRight, 
  Menu, 
  X, 
  Instagram, 
  Facebook, 
  Twitter,
  Award,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---
interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
}

interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
  image: string;
}

interface BlogPost {
  id: number;
  title: string;
  date: string;
  excerpt: string;
  image: string;
}

// --- Data ---
const SERVICES: Service[] = [
  {
    id: 'eye-tests',
    title: 'Comprehensive Eye Tests',
    description: 'Advanced clinical examinations using the latest technology to ensure your vision and eye health are at their best.',
    icon: <Eye className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1581594549595-3fa566b2c225?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'oct',
    title: '3D OCT Retinal Imaging',
    description: 'Hospital-grade technology that allows us to see beneath the surface of your eye for early detection of conditions.',
    icon: <Award className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'myopia',
    title: 'Myopia Management',
    description: 'Specialist care for children to help slow down the progression of short-sightedness using innovative lenses.',
    icon: <CheckCircle2 className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1543333995-a78aea2eee50?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'contact-lenses',
    title: 'Contact Lens Clinic',
    description: 'Expert fitting for all types of contact lenses, including complex prescriptions and specialist dry eye solutions.',
    icon: <Eye className="w-6 h-6" />,
    image: 'https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=800'
  }
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    text: "The most thorough eye test I've ever had. The team at Weston really take their time to explain everything. Highly recommended!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 2,
    name: "David Thompson",
    text: "Incredible selection of frames you won't find anywhere else. The personal service is what keeps me coming back every year.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: 3,
    name: "Emma Wilson",
    text: "They were brilliant with my daughter's first eye test. Made her feel so relaxed and she loves her new glasses!",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150"
  }
];

const BRANDS = [
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Ray-Ban_logo.svg/1200px-Ray-Ban_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Oakley_logo.svg/2560px-Oakley_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Prada_Logo.svg/1280px-Prada_Logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Gucci_logo.svg/2560px-Gucci_logo.svg.png",
  "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f0/Tom_Ford_logo.svg/2560px-Tom_Ford_logo.svg.png"
];

const BLOG_POSTS: BlogPost[] = [
  {
    id: 1,
    title: "Why OCT Imaging is a Game Changer",
    date: "March 12, 2026",
    excerpt: "Discover how 3D retinal imaging can detect eye conditions years before symptoms appear.",
    image: "https://images.unsplash.com/photo-1579154235828-4519f39f9464?auto=format&fit=crop&q=80&w=600"
  },
  {
    id: 2,
    title: "Choosing the Right Frames for Your Face",
    date: "February 28, 2026",
    excerpt: "Our style experts share their top tips for finding the perfect pair of designer frames.",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&q=80&w=600"
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-brand-purple rounded-full flex items-center justify-center">
            <Eye className="text-white w-6 h-6" />
          </div>
          <span className={`text-2xl font-serif font-bold ${isScrolled ? 'text-brand-black' : 'text-white'}`}>
            Weston Opticians
          </span>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {['Services', 'About', 'Brands', 'Blog', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`} 
              className={`text-sm font-medium uppercase tracking-wider hover:text-brand-purple transition-colors ${isScrolled ? 'text-brand-black' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
          <button className="bg-brand-purple hover:bg-brand-purple-light text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all transform hover:scale-105 shadow-lg flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            Book Online
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-brand-black"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <Menu className={`w-8 h-8 ${isScrolled ? 'text-brand-black' : 'text-white'}`} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 bg-white z-[60] flex flex-col p-8"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-2xl font-serif font-bold text-brand-black">Weston Opticians</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-8 h-8 text-brand-black" />
              </button>
            </div>
            <div className="flex flex-col gap-6">
              {['Services', 'About', 'Brands', 'Blog', 'Contact'].map((item) => (
                <a 
                  key={item} 
                  href={`#${item.toLowerCase()}`} 
                  className="text-2xl font-serif text-brand-black hover:text-brand-purple"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <button className="mt-8 bg-brand-purple text-white px-8 py-4 rounded-full text-lg font-bold shadow-xl">
                Book Appointment
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1516062423079-7ca13cdc7f5a?auto=format&fit=crop&q=80&w=2000" 
          alt="Modern Opticians Interior" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-black/80 via-brand-black/40 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block bg-brand-purple/20 backdrop-blur-md border border-brand-purple/30 text-brand-purple-light px-4 py-1 rounded-full text-sm font-bold tracking-widest uppercase mb-6">
            Independent & Local
          </span>
          <h1 className="text-6xl md:text-8xl text-white font-serif leading-tight mb-6">
            Eye Care You <br />
            <span className="italic text-brand-purple-light">Can Trust.</span>
          </h1>
          <p className="text-xl text-white/80 mb-10 max-w-lg leading-relaxed">
            Weston Opticians combines clinical excellence with a personal touch. Experience the difference of independent eye care on your high street.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-brand-purple hover:bg-brand-purple-light text-white px-10 py-5 rounded-full text-lg font-bold transition-all shadow-2xl flex items-center justify-center gap-3 group">
              Book Your Eye Test
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-10 py-5 rounded-full text-lg font-bold transition-all">
              Explore Frames
            </button>
          </div>
        </motion.div>
      </div>

      {/* Floating Info Card */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="absolute bottom-12 right-12 hidden lg:block bg-white p-8 rounded-2xl shadow-2xl max-w-xs border border-gray-100"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="flex text-yellow-400">
            {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
          </div>
          <span className="text-sm font-bold text-gray-500">4.9/5 on Google</span>
        </div>
        <p className="text-gray-600 italic mb-4">"The best opticians in town. Professional, friendly and a great selection of frames."</p>
        <div className="flex items-center gap-3">
          <img src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=50" className="w-10 h-10 rounded-full object-cover" alt="Reviewer" />
          <span className="font-bold text-sm">Sarah Jenkins</span>
        </div>
      </motion.div>
    </section>
  );
};

const BrandsSection = () => {
  return (
    <section id="brands" className="py-20 bg-gray-50 border-y border-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-sm font-bold tracking-[0.2em] uppercase text-gray-400 mb-4">Designer Brands In-Store</h2>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-20 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            {BRANDS.map((logo, idx) => (
              <img key={idx} src={logo} alt="Brand Logo" className="h-8 md:h-12 object-contain" referrerPolicy="no-referrer" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const ServicesSection = () => {
  return (
    <section id="services" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <span className="text-brand-purple font-bold tracking-widest uppercase text-sm mb-4 block">Our Expertise</span>
            <h2 className="text-5xl md:text-6xl font-serif text-brand-black">Clinical Excellence, <br />Personal Care.</h2>
          </div>
          <p className="text-gray-500 max-w-sm mb-2">
            We invest in the latest diagnostic technology to provide the most thorough eye examinations possible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {SERVICES.map((service, idx) => (
            <motion.div 
              key={service.id}
              whileHover={{ y: -10 }}
              className="group bg-gray-50 rounded-3xl overflow-hidden border border-gray-100 transition-all"
            >
              <div className="h-48 overflow-hidden">
                <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <div className="p-8">
                <div className="w-12 h-12 bg-white rounded-2xl shadow-sm flex items-center justify-center text-brand-purple mb-6">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-serif mb-4">{service.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">{service.description}</p>
                <a href="#" className="inline-flex items-center gap-2 text-brand-purple font-bold text-sm group-hover:gap-3 transition-all">
                  Learn More <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-32 bg-brand-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&q=80&w=1000" 
                alt="Our Founder" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 bg-brand-purple p-10 rounded-3xl hidden md:block">
              <span className="text-5xl font-serif block mb-2">35+</span>
              <span className="text-sm font-bold uppercase tracking-widest opacity-80">Years of Heritage</span>
            </div>
          </div>
          
          <div>
            <span className="text-brand-purple-light font-bold tracking-widest uppercase text-sm mb-6 block">Our Story</span>
            <h2 className="text-5xl md:text-6xl font-serif mb-8">Founded on Trust, <br />Built on Community.</h2>
            <div className="space-y-6 text-white/70 text-lg leading-relaxed">
              <p>
                Weston Opticians was founded in 1991 by Dr. Arthur Weston with a simple mission: to provide the highest standard of eye care in a warm, welcoming environment.
              </p>
              <p>
                Unlike large chains, we are an independent, family-run business. This means we have the freedom to choose the best technology, the finest frames, and most importantly, to spend as much time as needed with every patient.
              </p>
              <p>
                Today, we continue that legacy, combining traditional values with cutting-edge clinical innovation. We don't just see patients; we see neighbors and friends.
              </p>
            </div>
            <button className="mt-10 border-b-2 border-brand-purple-light pb-2 font-bold hover:text-brand-purple-light transition-colors inline-flex items-center gap-2">
              Read Our Full History <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const TestimonialsSection = () => {
  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-5xl font-serif text-brand-black mb-6">What Our Patients Say</h2>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-6 h-6 fill-current" />)}
            </div>
            <span className="text-xl font-bold">4.9 Average Rating</span>
          </div>
          <p className="text-gray-500">Join over 5,000 happy patients who trust us with their vision.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="bg-gray-50 p-10 rounded-3xl border border-gray-100 relative">
              <div className="flex text-yellow-400 mb-6">
                {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
              </div>
              <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">"{t.text}"</p>
              <div className="flex items-center gap-4">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                <div>
                  <h4 className="font-bold text-brand-black">{t.name}</h4>
                  <span className="text-xs text-gray-400 uppercase tracking-widest">Verified Patient</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Simulated Google Reviews Widget */}
        <div className="mt-16 bg-white border border-gray-200 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-8 shadow-sm">
          <div className="flex items-center gap-4">
            <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_&#34;G&#34;_logo.svg/1200px-Google_&#34;G&#34;_logo.svg.png" className="w-8 h-8" alt="Google" />
            <div>
              <h4 className="font-bold">Google Reviews</h4>
              <p className="text-sm text-gray-500">Based on 248 reviews</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold">4.9</span>
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
            </div>
          </div>
          <button className="text-brand-purple font-bold hover:underline">Write a Review</button>
        </div>
      </div>
    </section>
  );
};

const BlogSection = () => {
  return (
    <section id="blog" className="py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-brand-purple font-bold tracking-widest uppercase text-sm mb-4 block">Eye Health Blog</span>
            <h2 className="text-5xl font-serif text-brand-black">Latest Insights</h2>
          </div>
          <button className="hidden md:block bg-white border border-gray-200 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
            View All Posts
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {BLOG_POSTS.map((post) => (
            <div key={post.id} className="group cursor-pointer">
              <div className="aspect-video rounded-3xl overflow-hidden mb-6">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" referrerPolicy="no-referrer" />
              </div>
              <span className="text-brand-purple font-bold text-sm uppercase tracking-widest mb-2 block">{post.date}</span>
              <h3 className="text-3xl font-serif mb-4 group-hover:text-brand-purple transition-colors">{post.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{post.excerpt}</p>
              <span className="inline-flex items-center gap-2 font-bold text-brand-black group-hover:gap-3 transition-all">
                Read Article <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2">
            <div className="bg-gray-100 rounded-3xl h-[500px] overflow-hidden relative grayscale hover:grayscale-0 transition-all duration-700">
              {/* Simulated Map */}
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                <div className="text-center">
                  <MapPin className="w-12 h-12 text-brand-purple mx-auto mb-4" />
                  <p className="font-serif text-2xl text-gray-500">Interactive Map View</p>
                  <p className="text-gray-400">94 High Street, Weston-super-Mare</p>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 bg-white p-6 rounded-2xl shadow-xl max-w-xs">
                <h4 className="font-bold mb-2">Weston Opticians</h4>
                <p className="text-sm text-gray-500">94 High Street, Weston-super-Mare, BS23 1HS</p>
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <div>
              <h2 className="text-4xl font-serif mb-8">Visit Us</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-purple/10 rounded-xl flex items-center justify-center text-brand-purple shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Address</h4>
                    <p className="text-gray-500">94 High Street, Weston-super-Mare, BS23 1HS</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-purple/10 rounded-xl flex items-center justify-center text-brand-purple shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Opening Hours</h4>
                    <div className="text-gray-500 text-sm space-y-1">
                      <p className="flex justify-between gap-8"><span>Mon - Fri:</span> <span>9:00am - 5:30pm</span></p>
                      <p className="flex justify-between gap-8"><span>Saturday:</span> <span>10:30am - 4:30pm</span></p>
                      <p className="flex justify-between gap-8 text-red-500"><span>Sunday:</span> <span>Closed</span></p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-purple/10 rounded-xl flex items-center justify-center text-brand-purple shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Phone</h4>
                    <p className="text-gray-500">01934 624 932</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 bg-brand-purple/10 rounded-xl flex items-center justify-center text-brand-purple shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold">Email</h4>
                    <p className="text-gray-500">hello@westonopticians.co.uk</p>
                  </div>
                </div>
              </div>
            </div>
            
            <button className="w-full bg-brand-black text-white py-5 rounded-2xl font-bold hover:bg-brand-purple transition-colors shadow-xl">
              Get Directions
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="bg-brand-black text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-purple rounded-full flex items-center justify-center">
                <Eye className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-serif font-bold">Weston Opticians</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">
              Providing expert eye care and designer eyewear to the Weston community since 1991. Independent, professional, and personal.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-purple transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-purple transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-purple transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/40">Quick Links</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#services" className="hover:text-brand-purple-light transition-colors">Our Services</a></li>
              <li><a href="#brands" className="hover:text-brand-purple-light transition-colors">Designer Brands</a></li>
              <li><a href="#about" className="hover:text-brand-purple-light transition-colors">Our Story</a></li>
              <li><a href="#blog" className="hover:text-brand-purple-light transition-colors">Eye Health Blog</a></li>
              <li><a href="#contact" className="hover:text-brand-purple-light transition-colors">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/40">Our Services</h4>
            <ul className="space-y-4 text-sm text-white/60">
              <li><a href="#" className="hover:text-brand-purple-light transition-colors">Eye Examinations</a></li>
              <li><a href="#" className="hover:text-brand-purple-light transition-colors">OCT Retinal Imaging</a></li>
              <li><a href="#" className="hover:text-brand-purple-light transition-colors">Myopia Management</a></li>
              <li><a href="#" className="hover:text-brand-purple-light transition-colors">Contact Lens Fitting</a></li>
              <li><a href="#" className="hover:text-brand-purple-light transition-colors">Dry Eye Clinic</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/40">Accreditations</h4>
            <div className="flex flex-wrap gap-4 opacity-40">
              {/* Simulated Accreditation Logos */}
              <div className="bg-white p-2 rounded h-12 w-20 flex items-center justify-center text-brand-black font-bold text-[10px] text-center">GOC REGISTERED</div>
              <div className="bg-white p-2 rounded h-12 w-20 flex items-center justify-center text-brand-black font-bold text-[10px] text-center">ABDO MEMBER</div>
              <div className="bg-white p-2 rounded h-12 w-20 flex items-center justify-center text-brand-black font-bold text-[10px] text-center">NHS PROVIDER</div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-xs text-white/30">
          <p>© 2026 Weston Opticians. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <BrandsSection />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <BlogSection />
      <ContactSection />
      <Footer />
      
      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <button className="w-full bg-brand-purple text-white py-4 rounded-full font-bold shadow-2xl flex items-center justify-center gap-2">
          <Calendar className="w-5 h-5" />
          Book Appointment
        </button>
      </div>
    </div>
  );
}
