import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { useNavigate } from 'react-router-dom';
import { FaArrowRight, FaLeaf } from 'react-icons/fa';

const Intro: React.FC = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(textRef.current?.children || [],
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "power3.out" }
      )
        .fromTo(imageRef.current,
          { x: 50, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: "power3.out" },
          "-=0.5"
        );

      // Floating animation for background elements
      gsap.to(".floating-shape", {
        y: -20,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        stagger: 0.5
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={heroRef} className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-amber-50/30 flex items-center overflow-hidden pt-20">
      {/* Abstract Background Shapes */}
      <div className="floating-shape absolute top-20 right-0 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl"></div>
      <div className="floating-shape absolute bottom-0 left-0 w-96 h-96 bg-emerald-200/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-center">

          {/* Text Content */}
          <div ref={textRef} className="space-y-8">
            <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-800 px-4 py-2 rounded-full text-sm font-bold tracking-wide">
              <FaLeaf className="text-emerald-600" />
              <span>100% Organic & Natural</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight">
              Experience the <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-500 to-orange-600">
                Golden Goodness
              </span> <br />
              of Nature
            </h1>

            <p className="text-lg text-slate-600 max-w-xl leading-relaxed">
              Discover the authentic taste of handcrafted jaggery. Made from the finest organic sugarcane, preserving traditional values and natural nutrients for your healthy lifestyle.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => navigate('/products')}
                className="bg-slate-900 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-lg shadow-slate-900/20 hover:bg-emerald-600 hover:shadow-emerald-600/30 transition-all flex items-center gap-2 group"
              >
                Explore Collection
                <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button
                onClick={() => navigate('/about')}
                className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-xl font-bold text-lg hover:border-slate-900 hover:bg-slate-50 transition-all"
              >
                Our Story
              </button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-slate-900">50k+</p>
                <p className="text-sm text-slate-500">Happy Customers</p>
              </div>
              <div className="w-px h-12 bg-slate-200"></div>
              <div>
                <p className="text-3xl font-bold text-slate-900">100%</p>
                <p className="text-sm text-slate-500">Pure & Organic</p>
              </div>
            </div>
          </div>

          {/* Image/Visual Content */}
          <div ref={imageRef} className="relative hidden md:block">
            <div className="relative z-10 bg-gradient-to-b from-amber-100 to-orange-50 rounded-[3rem] p-8 rotate-3 hover:rotate-0 transition-transform duration-700 shadow-2xl shadow-amber-900/10">
              <img
                src="https://images.unsplash.com/photo-1589367920969-ab8e050bbb04?auto=format&fit=crop&q=80&w=1000"
                alt="Organic Jaggery"
                className="w-full h-[500px] object-cover rounded-[2.5rem] shadow-inner"
              />

              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce" style={{ animationDuration: '3s' }}>
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                  <FaLeaf className="text-emerald-600 text-xl" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-bold uppercase">Certified</p>
                  <p className="text-slate-900 font-bold">Organic Product</p>
                </div>
              </div>
            </div>

            {/* Decorative Pattern */}
            <div className="absolute -top-10 -right-10 w-full h-full border-2 border-amber-200 rounded-[3rem] -z-10 rotate-6"></div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Intro;
