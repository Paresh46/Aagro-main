import React, { useState, useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from "../../Store/CartSlice";
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import {
    FaShoppingCart,
    FaStar,
    FaRegStar,
    FaStarHalfAlt,
    FaPlus,
    FaMinus,
    FaLeaf,
    FaRecycle,
    FaHeart,
    FaShieldAlt,
    FaChevronRight,
    FaUser,
    FaCheckCircle,
    FaFilter,
    FaSun,
    FaShoppingBag
} from 'react-icons/fa';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useNavigate, useSearchParams } from 'react-router-dom';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import Product1 from "../Assets/ced9c4ba-0d49-41ed-9ca5-e072740eb95a.jfif";
import Product2 from "../Assets/istockphoto-2150007871-612x612.webp";
import Product3 from "../Assets/istockphoto-2150007871-612x612.webp";

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

type Product = {
    id: number;
    name: string;
    image: string;
    price: number;
    description: string;
    rating: number;
    reviews: number;
    benefits?: string[];
    category: string;
};

const products: Product[] = [
    {
        id: 1,
        name: 'Liquid Jaggery',
        image: Product1,
        price: 120,
        rating: 4.8,
        reviews: 156,
        description: 'Pure liquid jaggery made from fresh sugarcane juice. Perfect for tea and coffee.',
        benefits: ['Rich in iron', 'Better digestion', 'Natural sweetener'],
        category: 'Liquid'
    },
    {
        id: 2,
        name: 'Jaggery Blocks',
        image: Product2,
        price: 80,
        rating: 4.9,
        reviews: 203,
        description: 'Traditional solid jaggery blocks rich in flavor. Ideal for traditional sweets.',
        benefits: ['Long shelf life', 'Traditional recipe', 'No additives'],
        category: 'Solid'
    },
    {
        id: 3,
        name: 'Jaggery Powder',
        image: Product3,
        price: 150,
        rating: 4.7,
        reviews: 98,
        description: 'Finely ground powder for easy cooking and baking. Dissolves instantly.',
        benefits: ['Easy to dissolve', 'Perfect for baking', 'Consistent texture'],
        category: 'Powder'
    }
];

const ProductPage: React.FC = () => {
    const dispatch = useDispatch();
    const [quantities, setQuantities] = useState<Record<number, number>>(
        products.reduce((acc, p) => ({ ...acc, [p.id]: 1 }), {})
    );
    const [showModal, setShowModal] = useState(false);
    const [activeTab, setActiveTab] = useState<'products' | 'quality' | 'reviews'>('products');
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const searchQuery = searchParams.get('search');

    const gridRef = useRef<HTMLDivElement>(null);
    const tabsRef = useRef<HTMLDivElement>(null);
    const textRefs = useRef<(HTMLDivElement | null)[]>([]);

    // Filter products based on search query
    const filteredProducts = products.filter(product => {
        if (!searchQuery) return true;
        const query = searchQuery.toLowerCase();
        return (
            product.name.toLowerCase().includes(query) ||
            product.description.toLowerCase().includes(query) ||
            product.category.toLowerCase().includes(query)
        );
    });

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Tabs Animation
            gsap.fromTo(tabsRef.current,
                { opacity: 0, y: 20 },
                { opacity: 1, y: 0, duration: 0.8, delay: 0.2, ease: "power3.out" }
            );

            // Product Grid Animation
            if (activeTab === 'products' && gridRef.current) {
                gsap.fromTo(gridRef.current.children,
                    { opacity: 0, y: 50, scale: 0.95 },
                    {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: gridRef.current,
                            start: "top 85%"
                        }
                    }
                );
            }
        });

        return () => ctx.revert();
    }, [activeTab, searchQuery]);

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

    const incrementQuantity = (id: number) => {
        setQuantities(prev => ({ ...prev, [id]: prev[id] + 1 }));
    };

    const decrementQuantity = (id: number) => {
        if (quantities[id] > 1) {
            setQuantities(prev => ({ ...prev, [id]: prev[id] - 1 }));
        }
    };

    const handleAddToCart = (product: Product) => {
        dispatch(
            addToCart({
                id: product.id,
                title: product.name,
                price: product.price,
                image: product.image,
                quantity: quantities[product.id],
            })
        );

        toast.success(
            <div className="flex items-center gap-4">
                <div className="bg-emerald-500/10 p-3 rounded-xl">
                    <FaShoppingBag className="text-emerald-600 text-xl" />
                </div>
                <div>
                    <p className="font-bold text-slate-800 text-base">Added to Cart</p>
                    <p className="text-sm text-slate-500">{quantities[product.id]} × {product.name}</p>
                </div>
            </div>,
            {
                className: 'rounded-2xl shadow-2xl border border-slate-100 bg-white/80 backdrop-blur-md',
                progressClassName: 'bg-gradient-to-r from-emerald-400 to-emerald-600',
                icon: false
            }
        );
    };

    const handleCheckoutClick = () => {
        setShowModal(true);
    };

    const handleAccountChoice = (hasAccount: boolean) => {
        setShowModal(false);
        if (!hasAccount) {
            navigate('/signup');
        } else {
            navigate('/login');
        }
    };

    const renderStars = (rating: number) => {
        return Array.from({ length: 5 }).map((_, i) => {
            const starValue = i + 1;
            if (starValue <= Math.floor(rating)) {
                return <FaStar key={i} className="text-amber-400 text-xs" />;
            }
            if (starValue === Math.ceil(rating) && rating % 1 >= 0.5) {
                return <FaStarHalfAlt key={i} className="text-amber-400 text-xs" />;
            }
            return <FaRegStar key={i} className="text-slate-200 text-xs" />;
        });
    };

    const slides = [
        {
            id: 1,
            badge: "100% Organic & Natural",
            title: "Pure Sweetness, Naturally.",
            desc: "Discover the authentic taste of traditional jaggery. Handcrafted with care, preserving nature's goodness in every bite.",
            icon: <FaLeaf className="w-5 h-5 text-emerald-400" />,
            bgGradient: "from-slate-900 via-slate-800 to-emerald-950",
            accentColor: "text-emerald-400"
        },
        {
            id: 2,
            badge: "Rich in Minerals",
            title: "Nature's Superfood",
            desc: "Packed with iron, magnesium, and essential vitamins. A healthier alternative to refined sugar that boosts your immunity.",
            icon: <FaHeart className="w-5 h-5 text-rose-400" />,
            bgGradient: "from-slate-900 via-slate-800 to-rose-950",
            accentColor: "text-rose-400"
        },
        {
            id: 3,
            badge: "Traditional Process",
            title: "Authentic Flavor",
            desc: "Made using age-old methods in iron vessels to retain the natural caramel taste and nutritional value.",
            icon: <FaSun className="w-5 h-5 text-amber-400" />,
            bgGradient: "from-slate-900 via-slate-800 to-amber-950",
            accentColor: "text-amber-400"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50/50 font-sans selection:bg-emerald-100 selection:text-emerald-900">
            <ToastContainer position="bottom-right" autoClose={3000} hideProgressBar={false} newestOnTop closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="light" />

            {/* Swiper Hero Section */}
            <div className="relative h-[400px] w-full overflow-hidden">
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
                            return '<span class="' + className + ' bg-white/50 hover:bg-white transition-all duration-300"></span>';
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
                                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] transform translate-x-1/3 -translate-y-1/3 animate-pulse"></div>
                                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[100px] transform -translate-x-1/3 translate-y-1/3 animate-pulse" style={{ animationDelay: '2s' }}></div>

                                <div
                                    ref={el => { textRefs.current[index] = el }}
                                    className="relative z-10 text-center px-6 max-w-5xl mx-auto"
                                >
                                    <div className="slide-badge inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl border border-white/10 rounded-full px-4 py-1.5 mb-6 mx-auto shadow-lg shadow-black/5">
                                        {slide.icon}
                                        <span className={`font-bold uppercase tracking-widest text-xs ${slide.accentColor}`}>
                                            {slide.badge}
                                        </span>
                                    </div>

                                    <h2 className="slide-title text-4xl md:text-6xl font-bold text-white mb-4 leading-tight tracking-tight">
                                        {slide.title.split(' ').map((word, i) => (
                                            <span key={i} className={i === slide.title.split(' ').length - 1 ? slide.accentColor : ''}>
                                                {word}{' '}
                                            </span>
                                        ))}
                                    </h2>

                                    <p className="slide-desc text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed font-light">
                                        {slide.desc}
                                    </p>
                                </div>
                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8 relative z-20 pb-24">
                {/* Navigation Tabs */}
                <div ref={tabsRef} className="flex justify-center mb-16">
                    <div className="bg-white/80 backdrop-blur-md p-1.5 rounded-full shadow-xl shadow-slate-200/50 inline-flex gap-1 border border-white/50">
                        {[
                            { id: 'products', label: 'Our Collection', icon: FaFilter },
                            { id: 'quality', label: 'Quality Promise', icon: FaShieldAlt },
                            { id: 'reviews', label: 'Customer Love', icon: FaHeart }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                className={`px-6 py-2.5 text-sm font-semibold rounded-full transition-all duration-500 flex items-center gap-2 ${activeTab === tab.id
                                    ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20'
                                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                                    }`}
                                onClick={() => setActiveTab(tab.id as any)}
                            >
                                <tab.icon className={`text-xs ${activeTab === tab.id ? 'text-emerald-400' : ''}`} />
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Products Grid */}
                {activeTab === 'products' && (
                    <div ref={gridRef} className="mb-20">
                        {searchQuery && (
                            <div className="mb-8 text-center">
                                <h3 className="text-2xl font-bold text-slate-800">
                                    Search Results for "<span className="text-emerald-600">{searchQuery}</span>"
                                </h3>
                                <p className="text-slate-500 mt-2">
                                    Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
                                </p>
                                {filteredProducts.length === 0 && (
                                    <button
                                        onClick={() => navigate('/products')}
                                        className="mt-4 text-emerald-600 hover:text-emerald-700 font-medium underline"
                                    >
                                        View all products
                                    </button>
                                )}
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
                            {filteredProducts.map(product => (
                                <div
                                    key={product.id}
                                    className="group bg-white rounded-[2rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 hover:-translate-y-2"
                                >
                                    {/* Image Container */}
                                    <div className="relative h-72 overflow-hidden bg-slate-100">
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-110"
                                            onError={(e) => {
                                                e.currentTarget.src = "https://via.placeholder.com/400x400?text=Jaggery+Image";
                                            }}
                                        />

                                        {/* Floating Badges */}
                                        <div className="absolute top-4 right-4 z-20 flex flex-col gap-2">
                                            <div className="bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg shadow-black/5 transform translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300 delay-100">
                                                <span className="text-slate-900 font-bold text-xs">{product.rating}</span>
                                                <FaStar className="text-amber-400 text-xs" />
                                            </div>
                                        </div>

                                        <div className="absolute top-4 left-4 z-20">
                                            <div className="bg-slate-900/90 backdrop-blur-md px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider text-white shadow-lg transform -translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                                                {product.category}
                                            </div>
                                        </div>

                                        {/* Quick Add Button (Visible on Hover) */}
                                        <button
                                            onClick={() => handleAddToCart(product)}
                                            className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 bg-white text-slate-900 font-bold py-3 px-8 rounded-full shadow-xl transform translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 hover:bg-emerald-500 hover:text-white flex items-center gap-2 w-[90%]"
                                        >
                                            <FaShoppingBag className="text-sm" />
                                            <span className="text-sm">Quick Add</span>
                                        </button>
                                    </div>

                                    {/* Content */}
                                    <div className="p-8">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <h2 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-emerald-600 transition-colors duration-300">{product.name}</h2>
                                                <div className="flex items-center gap-2 text-sm text-slate-400">
                                                    <div className="flex">{renderStars(product.rating)}</div>
                                                    <span className="text-xs font-medium">({product.reviews} reviews)</span>
                                                </div>
                                            </div>
                                            <div className="text-2xl font-bold text-slate-900">₹{product.price}</div>
                                        </div>

                                        <p className="text-slate-500 text-sm mb-6 line-clamp-2 leading-relaxed font-medium">
                                            {product.description}
                                        </p>

                                        <div className="space-y-3 mb-8">
                                            {product.benefits?.slice(0, 2).map((benefit, index) => (
                                                <div key={index} className="flex items-center gap-3 text-sm text-slate-600">
                                                    <div className="w-5 h-5 rounded-full bg-emerald-50 flex items-center justify-center flex-shrink-0">
                                                        <FaCheckCircle className="text-emerald-500 text-xs" />
                                                    </div>
                                                    <span className="font-medium">{benefit}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Quantity & Add to Cart */}
                                        <div className="flex items-center gap-4 pt-6 border-t border-slate-50">
                                            <div className="flex items-center bg-slate-50 rounded-full border border-slate-100 p-1">
                                                <button
                                                    onClick={() => decrementQuantity(product.id)}
                                                    disabled={quantities[product.id] <= 1}
                                                    className="w-8 h-8 flex items-center justify-center rounded-full text-slate-500 hover:bg-white hover:shadow-sm disabled:opacity-50 disabled:hover:bg-transparent disabled:hover:shadow-none transition-all"
                                                >
                                                    <FaMinus className="w-2.5 h-2.5" />
                                                </button>
                                                <span className="w-8 text-center font-bold text-slate-900 text-sm">
                                                    {quantities[product.id]}
                                                </span>
                                                <button
                                                    onClick={() => incrementQuantity(product.id)}
                                                    className="w-8 h-8 flex items-center justify-center rounded-full text-slate-500 hover:bg-white hover:shadow-sm transition-all"
                                                >
                                                    <FaPlus className="w-2.5 h-2.5" />
                                                </button>
                                            </div>

                                            <button
                                                onClick={() => handleAddToCart(product)}
                                                className="flex-1 bg-slate-900 hover:bg-emerald-600 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 shadow-lg shadow-slate-900/20 hover:shadow-emerald-600/30 flex items-center justify-center gap-2 group/btn"
                                            >
                                                <span className="text-sm">Add to Cart</span>
                                                <FaChevronRight className="text-xs group-hover/btn:translate-x-1 transition-transform" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Quality Section */}
                {activeTab === 'quality' && (
                    <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden mb-20">
                        <div className="grid md:grid-cols-2">
                            <div className="p-16 bg-slate-900 text-white flex flex-col justify-center relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/20 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
                                <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-500/20 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>

                                <div className="relative z-10">
                                    <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 mb-6">
                                        <FaShieldAlt className="text-emerald-400" />
                                        <span className="text-xs font-bold uppercase tracking-widest text-emerald-100">Our Promise</span>
                                    </div>
                                    <h2 className="text-4xl font-bold mb-6 leading-tight">Uncompromising <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Quality Standards</span></h2>
                                    <p className="text-slate-300 mb-10 leading-relaxed text-lg font-light">
                                        We believe that the best products come from nature, untouched and pure. Our commitment to quality ensures that every grain of jaggery you consume is free from chemicals and full of nutrients.
                                    </p>
                                    <div className="grid grid-cols-2 gap-8">
                                        {[
                                            { icon: FaLeaf, title: '100% Organic', color: 'text-emerald-400' },
                                            { icon: FaRecycle, title: 'Eco-Friendly', color: 'text-green-400' },
                                            { icon: FaHeart, title: 'Healthy', color: 'text-rose-400' },
                                            { icon: FaShieldAlt, title: 'Certified', color: 'text-blue-400' }
                                        ].map((item, i) => (
                                            <div key={i} className="flex items-center gap-4 group">
                                                <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-white/10 transition-colors duration-300`}>
                                                    <item.icon className={`${item.color} text-xl`} />
                                                </div>
                                                <span className="font-bold text-sm tracking-wide">{item.title}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="p-16 bg-slate-50/50">
                                <h3 className="text-2xl font-bold text-slate-900 mb-10">Our Traditional Process</h3>
                                <div className="space-y-10">
                                    {[
                                        { step: '01', title: 'Harvesting', desc: 'Selecting the finest organic sugarcane at peak maturity.' },
                                        { step: '02', title: 'Extraction', desc: 'Cold-pressing juice to retain maximum nutrients.' },
                                        { step: '03', title: 'Clarification', desc: 'Natural cleansing using vegetable extracts.' },
                                        { step: '04', title: 'Concentration', desc: 'Slow boiling in traditional iron vessels.' }
                                    ].map((item, i) => (
                                        <div key={i} className="flex gap-6 group">
                                            <span className="text-5xl font-bold text-slate-200 group-hover:text-emerald-500/20 transition-colors duration-300">{item.step}</span>
                                            <div>
                                                <h4 className="font-bold text-slate-900 mb-2 text-lg">{item.title}</h4>
                                                <p className="text-slate-500 leading-relaxed">{item.desc}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Reviews Section */}
                {activeTab === 'reviews' && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
                        {[
                            {
                                text: "The liquid jaggery has transformed my morning tea! It has a rich, caramel-like flavor without being overly sweet.",
                                author: "Priya Sharma",
                                role: "Home Baker",
                                rating: 5
                            },
                            {
                                text: "Best organic jaggery I've found in the market. The packaging is eco-friendly and the taste is authentic.",
                                author: "Rajesh Kumar",
                                role: "Health Enthusiast",
                                rating: 5
                            },
                            {
                                text: "I use the powder for my toddler's porridge. Dissolves instantly and I love that it's chemical-free.",
                                author: "Anjali Menon",
                                role: "Mother",
                                rating: 4
                            },
                            {
                                text: "Highly recommended! The delivery was quick and the product quality exceeded my expectations.",
                                author: "Vikram Patel",
                                role: "Chef",
                                rating: 5
                            }
                        ].map((review, i) => (
                            <div key={i} className="bg-white p-10 rounded-[2rem] shadow-sm border border-slate-100 hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 hover:-translate-y-1">
                                <div className="flex gap-1 mb-6">
                                    {renderStars(review.rating)}
                                </div>
                                <p className="text-slate-600 mb-8 leading-relaxed text-lg font-light italic">"{review.text}"</p>
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-orange-100 rounded-full flex items-center justify-center text-amber-600 font-bold text-xl shadow-inner">
                                        {review.author[0]}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-slate-900 text-lg">{review.author}</h4>
                                        <p className="text-xs text-slate-400 uppercase tracking-widest font-bold">{review.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* CTA Section */}
                <div className="bg-slate-900 rounded-[2.5rem] p-16 text-center text-white relative overflow-hidden shadow-2xl shadow-slate-900/30">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                    <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/20 rounded-full blur-[100px] transform translate-x-1/3 -translate-y-1/3"></div>
                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/20 rounded-full blur-[100px] transform -translate-x-1/3 translate-y-1/3"></div>

                    <div className="relative z-10">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">Ready to Switch to <br /><span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">Healthy Sweetness?</span></h2>
                        <p className="text-slate-400 mb-10 max-w-2xl mx-auto text-lg font-light leading-relaxed">
                            Join thousands of happy families who have made the healthy choice with our organic jaggery products.
                        </p>
                        <button
                            onClick={handleCheckoutClick}
                            className="bg-white text-slate-900 font-bold py-4 px-10 rounded-full shadow-xl hover:bg-emerald-50 transition-all transform hover:-translate-y-1 inline-flex items-center gap-3 text-lg"
                        >
                            Start Shopping Now <FaChevronRight className="text-sm" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-[2rem] shadow-2xl p-10 max-w-md w-full text-center transform transition-all scale-100 border border-white/20">
                        <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                            <FaShoppingCart className="text-emerald-500 text-4xl" />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-3">Ready to Checkout?</h2>
                        <p className="text-slate-500 mb-10 leading-relaxed">Please select how you would like to proceed with your order.</p>

                        <div className="space-y-4">
                            <button
                                className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg hover:shadow-slate-900/20 flex items-center justify-center gap-3"
                                onClick={() => handleAccountChoice(true)}
                            >
                                <FaUser className="text-sm" /> I have an account
                            </button>
                            <button
                                className="w-full bg-white border-2 border-slate-100 hover:border-slate-200 text-slate-700 font-bold py-4 px-6 rounded-xl transition-all hover:bg-slate-50"
                                onClick={() => handleAccountChoice(false)}
                            >
                                I'm a new customer
                            </button>
                        </div>

                        <button
                            className="mt-8 text-sm text-slate-400 hover:text-slate-800 font-semibold transition-colors"
                            onClick={() => setShowModal(false)}
                        >
                            Continue Shopping
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ProductPage;
