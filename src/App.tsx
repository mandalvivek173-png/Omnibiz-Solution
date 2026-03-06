import { motion, AnimatePresence } from "motion/react";
import { 
  Globe, 
  Utensils, 
  Hotel, 
  MessageSquare, 
  Search, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Instagram, 
  Facebook, 
  Phone, 
  Send,
  User,
  Briefcase,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  Maximize2
} from "lucide-react";
import { useState, useEffect, FormEvent, createContext, useContext, useRef } from "react";

// --- Context for Lightbox ---
const LightboxContext = createContext<{
  openLightbox: (src: string) => void;
} | null>(null);

const useLightbox = () => {
  const context = useContext(LightboxContext);
  if (!context) throw new Error("useLightbox must be used within a LightboxProvider");
  return context;
};

// --- Components ---

const Lightbox = ({ src, onClose }: { src: string; onClose: () => void }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-dark/95 backdrop-blur-xl flex items-center justify-center p-4 md:p-12 cursor-zoom-out"
      onClick={onClose}
    >
      <button 
        onClick={onClose}
        className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors p-2 bg-white/5 rounded-full"
      >
        <X className="w-8 h-8" />
      </button>
      
      <motion.img 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        src={src} 
        alt="Full Screen View" 
        className="max-w-full max-h-full object-contain rounded-2xl shadow-2xl border border-white/10"
        referrerPolicy="no-referrer"
        onClick={(e) => e.stopPropagation()}
      />
    </motion.div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "#services" },
    { name: "Portfolio", href: "#portfolio" },
    { name: "Process", href: "#process" },
    { name: "Founder", href: "#founder" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? "bg-dark/80 backdrop-blur-md border-b border-white/10 py-4" : "bg-transparent py-6"}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <img 
            src="https://i.ibb.co/Qjv603ZT/Whats-App-Image-2026-03-06-at-02-11-45.jpg" 
            alt="Omnibizsolution Logo" 
            className="w-10 h-10 rounded-xl object-cover border border-white/20 shadow-lg group-hover:scale-110 transition-transform duration-300"
          />
          <span className="text-2xl font-display font-bold tracking-tighter group-hover:text-white transition-colors">
            Omni<span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">biz</span>solution
          </span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-white/70 hover:text-primary transition-colors">
              {link.name}
            </a>
          ))}
          <a href="#contact" className="px-6 py-2.5 bg-linear-to-r from-primary to-secondary rounded-full text-sm font-bold glow-primary hover:scale-105 transition-transform">
            Get Started
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full left-0 w-full bg-dark border-b border-white/10 p-6 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={() => setIsMobileMenuOpen(false)}
              className="text-lg font-medium text-white/70 hover:text-primary"
            >
              {link.name}
            </a>
          ))}
          <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className="w-full py-3 bg-linear-to-r from-primary to-secondary rounded-xl text-center font-bold">
            Get Started
          </a>
        </motion.div>
      )}
    </nav>
  );
};

const ImageSlider = () => {
  const { openLightbox } = useLightbox();
  const images = [
    "https://i.ibb.co/z92m3kQ/image.png",
    "https://i.ibb.co/zVSZw9w4/image.png",
    "https://i.ibb.co/jk4JwQ40/image.png",
    "https://i.ibb.co/WW9LsYfc/image.png",
    "https://i.ibb.co/J97hT0h/image.png",
    "https://i.ibb.co/Q3FdbxC1/image.png",
    "https://i.ibb.co/6c16LYdL/image.png"
  ];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <div className="relative w-full aspect-[4/5] md:aspect-square overflow-hidden rounded-3xl border border-white/10 shadow-2xl group bg-dark">
      {images.map((img, index) => (
        <div key={img} className={`absolute inset-0 transition-opacity duration-1000 ${currentIndex === index ? "opacity-100" : "opacity-0"}`}>
          <motion.img
            src={img}
            alt={`Growth Strategy ${index + 1}`}
            className="w-full h-full object-cover cursor-zoom-in"
            referrerPolicy="no-referrer"
            onClick={() => openLightbox(img)}
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
        <div className="bg-dark/50 backdrop-blur-md p-4 rounded-full border border-white/20">
          <Maximize2 className="text-white w-8 h-8" />
        </div>
      </div>
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {images.map((_, index) => (
          <div 
            key={index} 
            className={`w-2 h-2 rounded-full transition-all duration-300 ${currentIndex === index ? "bg-primary w-6" : "bg-white/20"}`}
          />
        ))}
      </div>
    </div>
  );
};

const Hero = () => {
  const { openLightbox } = useLightbox();
  const heroImg = "https://i.ibb.co/zWd7DZZp/Black-and-White-Modern-Grow-Business-With-Us-Instagram-Post.jpg";
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/20 blur-[120px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/20 blur-[120px] rounded-full animate-pulse delay-700" />
      
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-primary text-xs font-bold uppercase tracking-widest mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Next-Gen Digital Agency
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-extrabold leading-[1.1] mb-6">
            Grow Your Business Online with <span className="text-gradient">Omnibizsolution</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 mb-10 max-w-xl leading-relaxed">
            Omnibizsolution helps businesses grow with modern websites, booking systems, AI tools, and automation solutions.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="#contact" className="px-8 py-4 bg-linear-to-r from-primary to-secondary rounded-xl font-bold text-lg flex items-center justify-center gap-2 glow-primary hover:scale-105 transition-transform">
              Get Your Website <ArrowRight className="w-5 h-5" />
            </a>
            <a href="#contact" className="px-8 py-4 bg-white/5 border border-white/10 rounded-xl font-bold text-lg flex items-center justify-center hover:bg-white/10 transition-colors">
              Book Free Consultation
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block group cursor-zoom-in"
          onClick={() => openLightbox(heroImg)}
        >
          <div className="relative z-10 animate-float">
            <img 
              src={heroImg} 
              alt="Omnibizsolution Digital Agency - Modern Website Development and AI Solutions" 
              className="rounded-3xl border border-white/10 shadow-2xl group-hover:border-primary/50 transition-colors"
              referrerPolicy="no-referrer"
              loading="eager"
            />
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl flex items-center justify-center">
              <Maximize2 className="text-white w-12 h-12" />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-glass p-6 rounded-2xl shadow-2xl">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <Zap className="text-primary w-6 h-6" />
                </div>
                <div>
                  <div className="text-2xl font-bold">100%</div>
                  <div className="text-xs text-white/50 uppercase tracking-wider">Growth Rate</div>
                </div>
              </div>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 border-2 border-primary/30 rounded-full border-dashed animate-spin-slow" />
        </motion.div>
      </div>
    </section>
  );
};

const TrustedBy = () => {
  const industries = ["Restaurants", "Hotels", "Furniture Shops", "Local Businesses", "E-commerce", "Real Estate"];
  
  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm font-bold text-white/40 uppercase tracking-[0.3em] mb-10">Trusted Across Industries</p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all">
          {industries.map((industry) => (
            <div key={industry} className="text-xl md:text-2xl font-display font-bold text-white/80">
              {industry}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Website Development",
      desc: "High-performance, SEO-optimized websites tailored to your business needs.",
      icon: <Globe className="w-8 h-8" />,
      color: "from-blue-500 to-cyan-400"
    },
    {
      title: "Restaurant Menu Systems",
      desc: "Digital QR menus and online ordering systems to streamline your dining experience.",
      icon: <Utensils className="w-8 h-8" />,
      color: "from-orange-500 to-red-400"
    },
    {
      title: "Hotel Booking Websites",
      desc: "Seamless booking engines that turn visitors into guests instantly.",
      icon: <Hotel className="w-8 h-8" />,
      color: "from-purple-500 to-pink-400"
    },
    {
      title: "AI Chatbots",
      desc: "24/7 automated customer support to handle inquiries and bookings.",
      icon: <MessageSquare className="w-8 h-8" />,
      color: "from-green-500 to-emerald-400"
    },
    {
      title: "Google Business Optimization",
      desc: "Rank higher on Google Maps and attract more local customers.",
      icon: <Search className="w-8 h-8" />,
      color: "from-yellow-500 to-amber-400"
    },
    {
      title: "Business Automation",
      desc: "Custom workflows that save time and reduce manual errors.",
      icon: <Zap className="w-8 h-8" />,
      color: "from-primary to-secondary"
    }
  ];

  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Our Premium Services</h2>
          <p className="text-white/50 max-w-2xl mx-auto">We provide end-to-end digital solutions designed to scale your business in the modern era.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-glass border border-white/10 hover:border-primary/50 transition-all group"
            >
              <div className={`w-16 h-16 rounded-2xl bg-linear-to-br ${service.color} flex items-center justify-center mb-8 shadow-lg group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
              <p className="text-white/50 leading-relaxed mb-6">{service.desc}</p>
              <div className="flex items-center gap-2 text-primary font-bold text-sm cursor-pointer group-hover:gap-4 transition-all">
                Learn More <ChevronRight className="w-4 h-4" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Benefits = () => {
  const benefits = [
    { title: "More Customers from Google", desc: "Expert SEO and Google Business optimization." },
    { title: "Professional Brand Image", desc: "Stunning designs that build instant trust." },
    { title: "Automated Enquiries", desc: "Let your website work for you 24/7." },
    { title: "Higher Online Visibility", desc: "Stand out from your competitors." },
    { title: "Better Customer Engagement", desc: "Interactive tools that keep users coming back." }
  ];

  return (
    <section className="py-32 bg-linear-to-b from-dark to-primary/5">
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">How We Help Your Business Grow</h2>
          <p className="text-white/50 mb-12 text-lg">We don't just build websites; we build growth engines that drive real business results for restaurants, hotels, and local businesses.</p>
          
          <div className="space-y-6">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="flex gap-4">
                <div className="mt-1">
                  <CheckCircle2 className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-xl font-bold mb-1">{benefit.title}</h4>
                  <p className="text-white/40">{benefit.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <ImageSlider />
          <div className="absolute top-1/2 -translate-y-1/2 -right-10 w-64 p-6 bg-glass rounded-2xl border border-white/20 shadow-2xl hidden md:block z-30">
            <div className="text-primary font-bold text-4xl mb-2">95%</div>
            <div className="text-sm text-white/60">Average increase in customer inquiries for our clients.</div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Portfolio = () => {
  const { openLightbox } = useLightbox();
  const projects = [
    { title: "Modern Business", category: "Digital Strategy", img: "https://i.ibb.co/nsf0n5CX/Black-Minimalist-Website-Mockup-Instagram-Post.png" },
    { title: "E-commerce Growth", category: "Online Store", img: "https://i.ibb.co/yHFt7w8/image.png" },
    { title: "AI Integration", category: "Automation", img: "https://i.ibb.co/kgYww3vR/Blue-and-White-Playful-AI-Assistant-Instagram-Post.png" },
    { title: "Digital Presence", category: "Web Solution", img: "https://i.ibb.co/whS6w1hz/image.png" },
    { title: "Premium Branding", category: "Brand Identity", img: "https://i.ibb.co/1t8Trm8v/image.png" }
  ];

  return (
    <section id="portfolio" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Portfolio Showcase</h2>
            <p className="text-white/50">A glimpse into the digital experiences we've crafted.</p>
          </div>
          <button className="px-8 py-3 border border-white/10 rounded-xl font-bold hover:bg-white/5 transition-colors">
            View All Projects
          </button>
        </div>

        <div className="columns-1 md:columns-2 gap-8 space-y-8">
          {projects.map((project) => (
            <motion.div
              key={project.title}
              whileHover={{ y: -10 }}
              className="break-inside-avoid group relative overflow-hidden rounded-3xl border border-white/10 cursor-zoom-in bg-dark"
              onClick={() => openLightbox(project.img)}
            >
              <img 
                src={project.img} 
                alt={`${project.title} - ${project.category} by Omnibizsolution`} 
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-linear-to-t from-dark/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity" />
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="bg-dark/50 backdrop-blur-md p-4 rounded-full border border-white/20">
                  <Maximize2 className="text-white w-8 h-8" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 p-8 w-full">
                <p className="text-primary text-sm font-bold uppercase tracking-widest mb-2">{project.category}</p>
                <h3 className="text-2xl font-bold">{project.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const { openLightbox } = useLightbox();
  const workflowImg = "https://i.ibb.co/kV169nq7/Purple-and-Pink-3-D-Illustrative-Modern-Digital-Marketing-Agency-Banner.png";
  const steps = [
    { step: "01", title: "Business Analysis", desc: "We dive deep into your business goals and target audience." },
    { step: "02", title: "UI/UX Design", desc: "Crafting a premium visual identity and seamless user experience." },
    { step: "03", title: "Development", desc: "Building your solution with cutting-edge technology and clean code." },
    { step: "04", title: "Launch & Optimization", desc: "Going live and continuously refining for maximum performance." }
  ];

  return (
    <section id="process" className="py-32 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Our Professional Workflow</h2>
          <p className="text-white/50 mb-12">A structured approach to delivering excellence.</p>
          <div className="max-w-4xl mx-auto mb-16 relative group cursor-zoom-in" onClick={() => openLightbox(workflowImg)}>
            <img 
              src={workflowImg} 
              alt="Our Professional Workflow" 
              className="rounded-3xl border border-white/10 shadow-2xl w-full group-hover:border-primary/50 transition-colors"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-3xl flex items-center justify-center">
              <Maximize2 className="text-white w-12 h-12" />
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((item) => (
            <div key={item.step} className="relative p-8 rounded-3xl bg-glass border border-white/10">
              <div className="text-6xl font-display font-black text-white/5 absolute top-4 right-4">{item.step}</div>
              <h3 className="text-2xl font-bold mb-4 relative z-10">{item.title}</h3>
              <p className="text-white/40 relative z-10">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Testimonials = () => {
  const reviews = [
    { name: "Rajesh Sharma", role: "Restaurant Owner", text: "Omnibizsolution transformed our restaurant with a digital menu. Our orders increased by 40% in the first month!" },
    { name: "Anjali Gupta", role: "Hotel Manager", text: "The booking system is flawless. It's so easy for our guests to book rooms directly, saving us huge commission fees." },
    { name: "Vikram Singh", role: "Retail Business", text: "Professional, fast, and very helpful. They truly understand what a local business needs to grow online." }
  ];

  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">What Business Owners Say</h2>
          <p className="text-white/50">Real feedback from our successful clients.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div key={review.name} className="p-8 rounded-3xl bg-glass border border-white/10 italic">
              <p className="text-white/70 mb-8 leading-relaxed">"{review.text}"</p>
              <div className="flex items-center gap-4 not-italic">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center font-bold text-primary">
                  {review.name[0]}
                </div>
                <div>
                  <div className="font-bold">{review.name}</div>
                  <div className="text-xs text-white/40 uppercase tracking-widest">{review.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Founder = () => {
  const { openLightbox } = useLightbox();
  const founderImg = "https://i.ibb.co/qFpjFBh9/Whats-App-Image-2026-02-28-at-19-30-53-1.jpg";
  return (
    <section id="founder" className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/10 blur-[150px] rounded-full" />
      
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-display font-bold">Founder & Owner</h2>
        </div>

        <motion.div 
          whileHover={{ scale: 1.02 }}
          className="bg-glass p-8 md:p-12 rounded-[40px] border border-white/10 shadow-2xl grid md:grid-cols-5 gap-12 items-center"
        >
          <div className="md:col-span-2">
            <div className="relative group cursor-zoom-in rounded-3xl overflow-hidden border border-white/10 shadow-2xl aspect-[4/5] bg-dark" onClick={() => openLightbox(founderImg)}>
              <img 
                src={founderImg} 
                alt="Vivek Kumar Mandal - Founder and CEO of Omnibizsolution" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="bg-dark/50 backdrop-blur-md p-4 rounded-full border border-white/20">
                  <Maximize2 className="text-white w-8 h-8" />
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 bg-primary p-4 rounded-2xl shadow-xl z-20">
                <Zap className="text-white w-6 h-6" />
              </div>
            </div>
          </div>
          
          <div className="md:col-span-3">
            <h3 className="text-3xl font-bold mb-2">Vivek Kumar Mandal</h3>
            <p className="text-primary font-bold uppercase tracking-widest text-sm mb-6">Founder & CEO – Omnibizsolution</p>
            <p className="text-white/60 text-lg leading-relaxed mb-8">
              “Vivek Kumar Mandal is the founder of Omnibizsolution. His mission is to help small businesses grow their online presence through modern websites, automation systems, and digital solutions. He focuses on creating professional, fast, and SEO-optimized websites that help businesses attract more customers and increase their visibility online.”
            </p>
            
            <div className="flex items-center gap-3 text-white/80 font-bold">
              <Phone className="w-5 h-5 text-primary" />
              8877261274
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const InquiryForm = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xlgprzza", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setSubmitted(true);
        form.reset();
      }
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  if (submitted) {
    return (
      <div className="text-center p-12 bg-glass rounded-3xl border border-primary/30">
        <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="text-primary w-10 h-10" />
        </div>
        <h3 className="text-3xl font-bold mb-4">Thank You!</h3>
        <p className="text-white/60">Thank you for contacting Omnibizsolution. Our team will reach out to you shortly.</p>
        <button onClick={() => setSubmitted(false)} className="mt-8 text-primary font-bold">Send another inquiry</button>
      </div>
    );
  }

  return (
    <form 
      onSubmit={handleSubmit} 
      action="https://formspree.io/f/xlgprzza" 
      method="POST" 
      className="space-y-6"
    >
      <div className="space-y-2">
        <label className="text-sm font-bold text-white/50 ml-1">Full Name</label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
          <input required name="name" type="text" placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:border-primary focus:bg-white/10 outline-hidden transition-all" />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-white/50 ml-1">Phone Number</label>
        <div className="relative">
          <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/20" />
          <input required name="phone" type="tel" placeholder="+91 8877261274" className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 focus:border-primary focus:bg-white/10 outline-hidden transition-all" />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold text-white/50 ml-1">Message / Project Details</label>
        <textarea required name="message" rows={5} placeholder="Tell us about your project..." className="w-full bg-white/5 border border-white/10 rounded-xl py-4 px-4 focus:border-primary focus:bg-white/10 outline-hidden transition-all"></textarea>
      </div>

      <button type="submit" className="w-full py-5 bg-linear-to-r from-primary to-secondary rounded-xl font-bold text-xl glow-primary hover:scale-[1.02] transition-transform">
        Send Inquiry
      </button>
      <p className="text-center text-white/30 text-xs mt-4">Powered by Formspree</p>
    </form>
  );
};

const ContactSection = () => {
  return (
    <section id="contact" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8">Start Your Project With Us</h2>
            <p className="text-xl text-white/50 mb-12">Tell us about your business and we will help you build a powerful online presence.</p>
            
            <div className="space-y-6">
              <a href="tel:+918877261274" className="flex items-center gap-6 group hover:bg-white/5 p-4 rounded-2xl transition-all">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-white/40 uppercase tracking-widest font-bold">Call Us Directly</div>
                  <div className="text-2xl font-bold">+91 8877261274</div>
                </div>
              </a>
              
              <a href="https://wa.me/918877261274" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group hover:bg-white/5 p-4 rounded-2xl transition-all">
                <div className="w-14 h-14 bg-green-500/10 rounded-2xl flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-white/40 uppercase tracking-widest font-bold">WhatsApp Chat</div>
                  <div className="text-2xl font-bold">+91 8877261274</div>
                </div>
              </a>

              <a href="https://t.me/omnibizsolution_official" target="_blank" rel="noopener noreferrer" className="flex items-center gap-6 group hover:bg-white/5 p-4 rounded-2xl transition-all">
                <div className="w-14 h-14 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary group-hover:scale-110 transition-transform">
                  <Send className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm text-white/40 uppercase tracking-widest font-bold">Telegram</div>
                  <div className="text-2xl font-bold">@omanibizsolution</div>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-glass p-8 md:p-12 rounded-[40px] border border-white/10 shadow-2xl relative">
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary/20 blur-[100px] rounded-full" />
            <InquiryForm />
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="pt-32 pb-12 border-t border-white/5 bg-dark">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-8 group cursor-pointer">
              <img 
                src="https://i.ibb.co/Qjv603ZT/Whats-App-Image-2026-03-06-at-02-11-45.jpg" 
                alt="Omnibizsolution Logo" 
                className="w-10 h-10 rounded-xl object-cover border border-white/20 shadow-lg group-hover:scale-110 transition-transform duration-300"
              />
              <span className="text-xl font-display font-bold tracking-tighter group-hover:text-white transition-colors">
                Omni<span className="bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">biz</span>solution
              </span>
            </div>
            <p className="text-white/40 leading-relaxed mb-8">
              Empowering businesses with premium digital solutions. We craft high-end websites and automation systems that drive growth.
            </p>
            <div className="flex gap-4">
              <a href="https://wa.me/918877261274" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors"><MessageCircle /></a>
              <a href="https://t.me/omnibizsolution_official" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors"><Send /></a>
              <a href="https://www.instagram.com/omnibizsolution" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors"><Instagram /></a>
              <a href="https://www.facebook.com/share/1CdV76VZz8/" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-primary transition-colors"><Facebook /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Quick Links</h4>
            <ul className="space-y-4 text-white/40">
              <li><a href="#" className="hover:text-primary transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-primary transition-colors">Services</a></li>
              <li><a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a></li>
              <li><a href="#process" className="hover:text-primary transition-colors">Process</a></li>
              <li><a href="#founder" className="hover:text-primary transition-colors">Founder</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Services</h4>
            <ul className="space-y-4 text-white/40">
              <li><a href="#" className="hover:text-primary transition-colors">Web Development</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Restaurant Systems</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Hotel Booking</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">AI Chatbots</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Business Automation</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8">Contact Us</h4>
            <ul className="space-y-4 text-white/40">
              <li className="flex items-center gap-3"><Phone className="w-4 h-4 text-primary" /> +91 8877261274</li>
              <li className="flex items-center gap-3">
                <a href="mailto:omnibizsolution1@gmail.com" className="hover:text-primary transition-colors">omnibizsolution1@gmail.com</a>
              </li>
              <li className="mt-8">
                <a href="https://wa.me/918877261274" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-green-500 rounded-xl text-white font-bold text-sm">
                  <MessageCircle className="w-4 h-4" /> WhatsApp Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-white/20 text-sm">
          <p>© 2026 Omnibizsolution. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

const FloatingButtons = () => {
  return (
    <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-4">
      <motion.a
        href="https://wa.me/918877261274?text=Hello%20I%20want%20to%20know%20about%20your%20website%20services"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, x: -5 }}
        className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-2xl text-white group relative"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-full mr-4 px-3 py-1 bg-dark/80 backdrop-blur-md border border-white/10 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Chat with us on WhatsApp
        </span>
      </motion.a>
      
      <motion.a
        href="https://t.me/omnibizsolution_official"
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.1, x: -5 }}
        className="w-14 h-14 bg-blue-500 rounded-full flex items-center justify-center shadow-2xl text-white group relative"
      >
        <Send className="w-7 h-7" />
        <span className="absolute right-full mr-4 px-3 py-1 bg-dark/80 backdrop-blur-md border border-white/10 rounded-lg text-xs font-bold opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Contact us on Telegram
        </span>
      </motion.a>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <LightboxContext.Provider value={{ 
      openLightbox: (src) => setSelectedImage(src)
    }}>
      <div className="selection:bg-primary selection:text-dark">
        <Navbar />
        <Hero />
        <TrustedBy />
        <Services />
        <Benefits />
        <Portfolio />
        <Process />
        <Testimonials />
        <Founder />
        
        <section className="py-20 bg-linear-to-r from-primary/10 to-secondary/10 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-8">Turn Your Business Into a Powerful Online Brand</h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" className="px-10 py-4 bg-linear-to-r from-primary to-secondary rounded-xl font-bold text-lg glow-primary hover:scale-105 transition-transform">
                Start Your Project
              </a>
              <a href="#contact" className="px-10 py-4 bg-white/5 border border-white/10 rounded-xl font-bold text-lg hover:bg-white/10 transition-colors">
                Contact Us
              </a>
            </div>
          </div>
        </section>

        <ContactSection />
        <Footer />
        <FloatingButtons />

        {/* Global Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <Lightbox src={selectedImage} onClose={() => setSelectedImage(null)} />
          )}
        </AnimatePresence>
      </div>
    </LightboxContext.Provider>
  );
}
