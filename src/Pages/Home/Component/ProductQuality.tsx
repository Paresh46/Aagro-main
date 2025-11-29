import React, { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaLeaf, FaHeart, FaSun, FaShieldAlt, FaRecycle, FaCheckCircle } from 'react-icons/fa';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

gsap.registerPlugin(ScrollTrigger);

const ProductQuality: React.FC = () => {
    const textRefs = useRef<(HTMLDivElement | null)[]>([]);

    const animateSlideText = (index: number) => {
        const activeText = textRefs.current[index];
        if (activeText) {
            const title = activeText.querySelector('.slide-title');
            const desc = activeText.querySelector('.slide-desc');
            const badge = activeText.querySelector('.slide-badge');

            const tl = gsap.timeline();

            tl.fromTo(badge,
                { y: -20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
            )
                .fromTo(title,
                    { y: 30, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
                    "-=0.3"
                )
                .fromTo(desc,
                    { y: 20, opacity: 0 },
                    { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" },
                    "-=0.6"
                );
        }
    };

    const slides = [
        {
            id: 1,
            badge: "100% Organic & Natural",
            title: "Pure Sweetness, Naturally.",
            desc: "Discover the authentic taste of traditional jaggery. Handcrafted with care, preserving nature's goodness in every bite.",
            icon: <FaLeaf className="w-8 h-8 text-emerald-400" />,
            bgGradient: "from-slate-900 via-slate-800 to-emerald-900",
            accentColor: "text-emerald-400"
        },
        {
            id: 2,
            badge: "Rich in Minerals",
            title: "Nature's Superfood",
            desc: "Packed with iron, magnesium, and essential vitamins. A healthier alternative to refined sugar that boosts your immunity.",
            icon: <FaHeart className="w-8 h-8 text-red-400" />,
            bgGradient: "from-slate-900 via-slate-800 to-red-900",
            accentColor: "text-red-400"
        },
        {
            id: 3,
            badge: "Traditional Process",
            title: "Authentic Flavor",
            desc: "Made using age-old methods in iron vessels to retain the natural caramel taste and nutritional value.",
            icon: <FaSun className="w-8 h-8 text-amber-400" />,
            bgGradient: "from-slate-900 via-slate-800 to-amber-900",
            accentColor: "text-amber-400"
        },
        {
            id: 4,
            badge: "Certified Quality",
            title: "Trust in Every Bite",
            desc: "Lab-tested and certified organic. We ensure that our jaggery meets the highest standards of purity and safety.",
            icon: <FaShieldAlt className="w-8 h-8 text-blue-400" />,
            bgGradient: "from-slate-900 via-slate-800 to-blue-900",
            accentColor: "text-blue-400"
        }
    ];

    return (
        <div className="py-20 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">

                {/* Swiper Section */}
                <div className="rounded-3xl overflow-hidden shadow-2xl mb-20 relative h-[500px]">
                    <Swiper
                        modules={[Autoplay, EffectFade, Navigation, Pagination]}
                        effect={'fade'}
                        speed={1000}
                        autoplay={{
                            delay: 5000,
                            disableOnInteraction: false,
                        }}
                        pagination={{
                            clickable: true,
                            renderBullet: function (index, className) {
                                return '<span class="' + className + ' bg-white opacity-50 hover:opacity-100"></span>';
                            },
                        }}
                        navigation={true}
                        loop={true}
                        className="h-full w-full"
                        onSlideChange={(swiper) => animateSlideText(swiper.realIndex)}
                        onSwiper={(swiper) => animateSlideText(swiper.realIndex)}
                    >
                        {slides.map((slide, index) => (
                            <SwiperSlide key={slide.id}>
                                <div className={`w-full h-full bg-gradient-to-br ${slide.bgGradient} flex items-center justify-center relative overflow-hidden`}>
                                    {/* Abstract Background Shapes */}
                                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3"></div>
                                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3"></div>

                                    <div
                                        ref={el => { textRefs.current[index] = el }}
                                        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
                                    >
                                        <div className="slide-badge inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full px-6 py-2 mb-8 mx-auto">
                                            {slide.icon}
                                            <span className={`font-bold uppercase tracking-wider text-sm ${slide.accentColor}`}>
                                                {slide.badge}
                                            </span>
                                        </div>

                                        <h2 className="slide-title text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                                            {slide.title.split(' ').map((word, i) => (
                                                <span key={i} className={i === slide.title.split(' ').length - 1 ? slide.accentColor : ''}>
                                                    {word}{' '}
                                                </span>
                                            ))}
                                        </h2>

                                        <p className="slide-desc text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                                            {slide.desc}
                                        </p>
                                    </div>
                                </div>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                </div>

                {/* Why Choose Section */}
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-4xl font-bold text-slate-900 mb-6">Why Choose Our Jaggery?</h2>
                        <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                            We take pride in our traditional process that ensures you get the most authentic and nutritious jaggery. Unlike refined sugar, our jaggery is packed with minerals and free from harmful chemicals.
                        </p>

                        <div className="space-y-6">
                            {[
                                { icon: FaRecycle, title: "Eco-Friendly Packaging", desc: "We use biodegradable materials to minimize our environmental footprint." },
                                { icon: FaCheckCircle, title: "Lab Tested Purity", desc: "Every batch is tested for purity and safety standards." },
                                { icon: FaHeart, title: "Supports Local Farmers", desc: "We source directly from farmers, ensuring fair trade prices." }
                            ].map((item, i) => (
                                <div key={i} className="flex gap-4">
                                    <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <item.icon className="text-emerald-600 text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-slate-900 mb-1">{item.title}</h3>
                                        <p className="text-slate-500">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-tr from-emerald-200 to-amber-200 rounded-[3rem] rotate-3 transform"></div>
                        <img
                            src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=1000"
                            alt="Jaggery Process"
                            className="relative z-10 rounded-[3rem] shadow-2xl w-full h-[600px] object-cover"
                        />
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ProductQuality;
