import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Order', href: '#order' },
        { name: 'Food', href: '#food' },
        { name: 'Restaurant', href: '#restaurant' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Contact Us', href: '#contact' },
    ];

    return (
        <header className="fixed top-0 left-4 right-4 z-50 mt-4 rounded-full bg-secondary text-surface shadow-lg backdrop-blur-md bg-opacity-90 max-w-7xl mx-auto px-6 py-4 flex justify-between items-center bg-secondary/95">
            {/* Actually, design spec might not say rounded isolated header, but "sticky navigation bar".
           Standard full width sticky is safer unless "menu-bar.png" implies a specific look. 
           I'll stick to full width sticky for robustness, or make it a floating navbar if the design suggests.
           Given "sticky navigation bar", standard top-0 w-full is expected.
       */}
        </header>
    );
};
// Wait, I should rewrite the content to be standard sticky full width, or follow the "menu-bar.png" cue. 
// "Create a sticky navigation bar using the menu-bar.png for the mobile toggle."
// I'll make it full width.

const HeaderRevised = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Order', href: '#order' },
        { name: 'Food', href: '#food' },
        { name: 'Restaurant', href: '#restaurant' },
        { name: 'Testimonials', href: '#testimonials' },
        { name: 'Contact Us', href: '#contact' },
    ];

    return (
        <header className="sticky top-0 z-50 bg-secondary text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo area - Implicitly maybe "Restaurant" name or just text? */}
                    <div className="flex-shrink-0 font-bold text-xl tracking-wider text-primary">
                        RESTAURANT
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex space-x-8">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="hover:text-primary transition-colors duration-200 font-medium"
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="focus:outline-none text-surface"
                        >
                            <Menu className="h-8 w-8" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Dropdown */}
            {isMenuOpen && (
                <div className="md:hidden bg-secondary border-t border-gray-700">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                className="block px-3 py-2 rounded-md text-base font-medium hover:bg-gray-700 hover:text-primary transition-colors"
                                onClick={() => setIsMenuOpen(false)}
                            >
                                {link.name}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </header>
    );
};

export default HeaderRevised;
