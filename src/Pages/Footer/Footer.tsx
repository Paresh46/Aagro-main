import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
  FaLeaf,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaArrowRight,
  FaHeart
} from 'react-icons/fa';
import { Link } from 'react-router-dom';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

const Footer: React.FC = () => {
  const footerRef = useRef<HTMLElement>(null);
  const bgShapesRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Floating Background Shapes
      if (bgShapesRef.current) {
        gsap.to(bgShapesRef.current.children, {
          y: -30,
          rotation: 10,
          duration: 4,
          stagger: {
            each: 0.5,
            yoyo: true,
            repeat: -1
          },
          ease: "sine.inOut"
        });
      }

      // Staggered Entrance Animation
      if (contentRef.current) {
        gsap.fromTo(contentRef.current.children,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power3.out",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 80%",
              toggleActions: "play none none reverse"
            }
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const currentYear = new Date().getFullYear();

  const links = [
    {
      title: 'Company', items: [
        { name: 'About Us', path: '/about' },
        { name: 'Our Story', path: '/about' },
        { name: 'Careers', path: '#' },
        { name: 'Contact', path: '/contact' }
      ]
    },
    {
      title: 'Products', items: [
        { name: 'Jaggery Cubes', path: '/products' },
        { name: 'Jaggery Powder', path: '/products' },
        { name: 'Liquid Jaggery', path: '/products' },
        { name: 'Gift Hampers', path: '/products' }
      ]
    },
    {
      title: 'Support', items: [
        { name: 'FAQ', path: '#' },
        { name: 'Shipping Policy', path: '#' },
        { name: 'Returns', path: '#' },
        { name: 'Privacy Policy', path: '#' }
      ]
    }
  ];

  return (
    <footer ref={footerRef} className="relative bg-slate-900 text-slate-300 overflow-hidden pt-20 pb-10">
      {/* Animated Background Elements */}
      <div ref={bgShapesRef} className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute top-10 left-10 w-64 h-64 bg-emerald-500 rounded-full blur-3xl mix-blend-screen" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-amber-500 rounded-full blur-3xl mix-blend-screen" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500 rounded-full blur-3xl mix-blend-screen" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div ref={contentRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">

          {/* Brand Section */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="inline-flex items-center gap-2 text-2xl font-bold text-white">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-900/20">
                <FaLeaf className="text-white text-lg" />
              </div>
              <span>Anand<span className="text-emerald-500">Agro</span></span>
            </Link>
            <p className="text-slate-400 leading-relaxed">
              Bringing the purest form of sweetness to your table. Our organic jaggery is crafted with care, preserving tradition and health in every bite.
            </p>
            <div className="flex items-center gap-4">
              {[FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 hover:bg-emerald-500 hover:text-white transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Links Sections */}
          {links.map((section, idx) => (
            <div key={idx} className="lg:col-span-2 space-y-6">
              <h3 className="text-white font-semibold text-lg">{section.title}</h3>
              <ul className="space-y-3">
                {section.items.map((item, i) => (
                  <li key={i}>
                    <Link
                      to={item.path}
                      className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Newsletter Section */}
          <div className="lg:col-span-2 space-y-6">
            <h3 className="text-white font-semibold text-lg">Stay Updated</h3>
            <p className="text-slate-400 text-sm">Subscribe to our newsletter for latest updates and offers.</p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all placeholder:text-slate-500"
                />
                <button
                  type="submit"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-emerald-500 rounded-md flex items-center justify-center text-white hover:bg-emerald-600 transition-colors"
                >
                  <FaArrowRight className="text-sm" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            &copy; {currentYear} Anand Agro Industries. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>Made with</span>
            <FaHeart className="text-red-500 animate-pulse" />
            <span>in India</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
