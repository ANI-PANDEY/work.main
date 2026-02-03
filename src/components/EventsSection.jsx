import React from 'react';

const EventsSection = () => {
    return (
        <section id="testimonials" className="relative h-[600px] w-full flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/assets/pexels-rachel-claire-6752433.jpg"
                    alt="The Stage on Broadway"
                    className="w-full h-full object-cover"
                    onError={(e) => { e.currentTarget.src = 'https://images.pexels.com/photos/6752433/pexels-photo-6752433.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'; }}
                />
                <div className="absolute inset-0 bg-black/60" /> {/* Darker overlay for text readability */}
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                <h2 className="text-3xl md:text-5xl font-bold text-surface mb-6">
                    Featured Location: The Stage
                </h2>
                <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
                    Join us for live events and unforgettable evenings. Experience the atmosphere that makes our restaurant unique.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-surface mt-12">
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                        <h3 className="text-2xl font-bold text-primary mb-2">Live Music</h3>
                        <p>Every Friday & Saturday</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                        <h3 className="text-2xl font-bold text-primary mb-2">Private Events</h3>
                        <p>Book for special occasions</p>
                    </div>
                    <div className="bg-white/10 backdrop-blur-sm p-6 rounded-lg">
                        <h3 className="text-2xl font-bold text-primary mb-2">Happy Hour</h3>
                        <p>Daily 5PM - 7PM</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EventsSection;
