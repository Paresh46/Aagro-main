import { useEffect, useRef } from 'react';
import { Leaf, Award, Factory, Users, ArrowRight, Star, ShieldCheck, Sprout, HeartHandshake } from 'lucide-react';
import gsap from 'gsap';

function Aintro() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const imageSectionRef = useRef<HTMLDivElement>(null);
  const featuresRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();

      tl.fromTo(heroTextRef.current?.children || [],
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: 'power3.out' }
      )
        .fromTo(imageSectionRef.current,
          { x: 50, opacity: 0 },
          { x: 0, opacity: 1, duration: 1, ease: 'power3.out' },
          "-=0.8"
        )
        .fromTo(featuresRef.current?.children || [],
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' },
          "-=0.5"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="min-h-screen bg-[#FAFAF9] text-stone-800 overflow-hidden font-sans selection:bg-amber-200 selection:text-amber-900">
      {/* Abstract Background Shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -right-[10%] w-[70%] h-[70%] bg-gradient-to-br from-amber-100/40 to-orange-50/40 rounded-full blur-3xl opacity-60" />
        <div className="absolute top-[20%] -left-[10%] w-[50%] h-[50%] bg-gradient-to-tr from-yellow-50/50 to-amber-50/50 rounded-full blur-3xl opacity-60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-16 lg:pt-24 pb-24">

        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-24">

          {/* Left: Text Content */}
          <div ref={heroTextRef} className="flex flex-col items-start space-y-8">

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-stone-200 shadow-sm hover:border-amber-200 transition-colors cursor-default">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span className="text-sm font-semibold text-stone-600 tracking-wide uppercase">Premium Quality Guaranteed</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl lg:text-7xl font-bold tracking-tight text-stone-900 leading-[1.1]">
              Pure Sweetness, <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600 relative">
                Straight from Nature
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-amber-200 opacity-60" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00025 7.00001C30.5003 3.00001 85.0003 -2.49999 198.001 3.50001" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg>
              </span>
            </h1>

            <p className="text-xl text-stone-600 leading-relaxed max-w-lg">
              Discover the rich, authentic taste of Anand Agro Jaggery. Handcrafted with care, preserving the natural nutrients and wholesome goodness for your family.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button className="group relative px-8 py-4 bg-stone-900 text-white rounded-full font-medium text-lg overflow-hidden shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1">
                <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-amber-500 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <span className="relative flex items-center gap-2">
                  Explore Products
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </span>
              </button>
              <button className="px-8 py-4 bg-white text-stone-700 border border-stone-200 rounded-full font-medium text-lg hover:bg-stone-50 hover:border-stone-300 transition-all shadow-sm hover:shadow-md">
                Our Process
              </button>
            </div>

            {/* Mini Stats */}
            <div className="flex items-center gap-8 pt-8 border-t border-stone-200 w-full">
              <div>
                <p className="text-3xl font-bold text-stone-900">25+</p>
                <p className="text-sm text-stone-500 font-medium uppercase tracking-wider">Years Legacy</p>
              </div>
              <div className="w-px h-12 bg-stone-200" />
              <div>
                <p className="text-3xl font-bold text-stone-900">100%</p>
                <p className="text-sm text-stone-500 font-medium uppercase tracking-wider">Organic</p>
              </div>
              <div className="w-px h-12 bg-stone-200" />
              <div>
                <p className="text-3xl font-bold text-stone-900">5k+</p>
                <p className="text-sm text-stone-500 font-medium uppercase tracking-wider">Happy Clients</p>
              </div>
            </div>
          </div>

          {/* Right: Visual Composition */}
          <div ref={imageSectionRef} className="relative lg:h-[600px] flex items-center justify-center">
            <div className="relative w-full max-w-md aspect-[4/5]">
              {/* Main Card */}
              <div className="absolute inset-0 bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-stone-100">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-50 to-orange-50 opacity-50" />

                {/* Decorative Pattern */}
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#A8A29E 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>

                {/* Center Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-40 h-40 mb-8 rounded-full bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center shadow-inner relative">
                    <div className="absolute inset-0 rounded-full border border-white/50" />
                    <Leaf className="w-16 h-16 text-amber-600 drop-shadow-sm" />
                  </div>
                  <h3 className="text-3xl font-bold text-stone-800 mb-2">Anand Agro</h3>
                  <p className="text-amber-700 font-medium tracking-wide">Premium Jaggery Products</p>

                  <div className="mt-8 flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-amber-100 shadow-sm">
                    <ShieldCheck className="w-5 h-5 text-green-600" />
                    <span className="text-sm font-semibold text-stone-600">FSSAI Certified</span>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <div className="absolute -right-8 top-20 p-4 bg-white rounded-2xl shadow-xl border border-stone-100 animate-[bounce_3s_infinite]">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Sprout className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-500 uppercase">Natural</p>
                    <p className="text-sm font-bold text-stone-800">Chemical Free</p>
                  </div>
                </div>
              </div>

              <div className="absolute -left-8 bottom-32 p-4 bg-white rounded-2xl shadow-xl border border-stone-100 animate-[bounce_4s_infinite] delay-700">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-lg">
                    <Factory className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-stone-500 uppercase">Process</p>
                    <p className="text-sm font-bold text-stone-800">Hygienic</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div ref={featuresRef} className="grid md:grid-cols-3 gap-8">
          {[
            {
              icon: HeartHandshake,
              title: "Farmer Partnerships",
              desc: "We work directly with local farmers to ensure the highest quality sugarcane.",
              color: "bg-orange-100 text-orange-600"
            },
            {
              icon: Award,
              title: "Premium Quality",
              desc: "Rigorous quality checks at every stage of production to ensure purity.",
              color: "bg-amber-100 text-amber-600"
            },
            {
              icon: Leaf,
              title: "Sustainable",
              desc: "Eco-friendly packaging and sustainable farming practices.",
              color: "bg-green-100 text-green-600"
            }
          ].map((feature, idx) => (
            <div key={idx} className="group p-8 bg-white rounded-3xl border border-stone-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className={`w-14 h-14 ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-stone-900 mb-3">{feature.title}</h3>
              <p className="text-stone-600 leading-relaxed">{feature.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default Aintro;