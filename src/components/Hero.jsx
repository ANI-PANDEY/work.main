import React from 'react';
import Button from './ui/Button';

const Hero = () => {
    return (
        <section
            id="home"
            className="relative h-screen w-full flex items-center justify-center overflow-hidden"
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/assets/pexels-robin-stickel-70497.jpg"
                    alt="Delicious Burger and Fries"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.src = 'https://images.pexels.com/photos/70497/pexels-photo-70497.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'; }}
                />
                {/* Fallback to online image if local not found for demo purposes, or just show broken image alt */}
                <div className="absolute inset-0 bg-black/50" /> {/* Overlay */}
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4">
                <h1 className="text-5xl md:text-7xl font-bold text-surface mb-8 tracking-widest drop-shadow-lg">
                    My Sweet Cafe
                </h1>
                <div className="flex justify-center">
                    <Button onClick={() => window.location.href = '#order'}>
                        Click Me
                    </Button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
