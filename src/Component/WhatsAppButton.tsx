import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton: React.FC = () => {
    const phoneNumber = "919876543210"; // Replace with actual number
    const message = "Hello! I would like to know more about your products.";

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <div className="fixed bottom-6 right-6 z-50 flex items-center group">
            <span className="absolute right-16 bg-gray-800 text-white text-sm px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap shadow-md pointer-events-none">
                Chat with us
                {/* Tooltip Arrow */}
                <span className="absolute top-1/2 -right-1 -translate-y-1/2 border-4 border-transparent border-l-gray-800"></span>
            </span>
            <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg hover:bg-green-600 hover:scale-110 transition-all duration-300 animate-bounce-slow"
                aria-label="Chat on WhatsApp"
            >
                <FaWhatsapp className="w-8 h-8" />
            </a>
        </div>
    );
};

export default WhatsAppButton;
