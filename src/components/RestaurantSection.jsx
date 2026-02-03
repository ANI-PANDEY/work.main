import React from 'react';

const RestaurantSection = () => {
    return (
        <section id="restaurant" className="py-20 bg-gray-50 text-secondary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Image - Reversed layout on Desktop */}
                    <div className="h-[400px] md:h-[500px] w-full overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
                        <img
                            src="/assets/pexels-eva-bronzini-6141651.jpg"
                            alt="Outdoor Seating"
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                            onError={(e) => { e.currentTarget.src = 'https://images.pexels.com/photos/6141651/pexels-photo-6141651.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'; }}
                        />
                    </div>

                    {/* Text Content */}
                    <div className="space-y-6">
                        <h2 className="text-4xl font-bold text-secondary mb-4">
                            Our <span className="text-primary">Restaurant</span>
                        </h2>
                        <p className="text-lg leading-relaxed text-gray-700 hyphens-auto break-words">
                            Nestled in the heart of the city, My Sweet Cafe offers a warm and inviting atmosphere perfect for any occasion. Our rustic-modern decor and comfortable seating make it the ideal spot for a romantic dinner, a family gathering, or a casual catch-up with friends.
                        </p>
                        <p className="text-lg leading-relaxed text-gray-700 hyphens-auto break-words">
                            We believe that great food brings people together. Our dedicated staff is committed to providing exceptional service, making you feel right at home from the moment you walk through our doors.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default RestaurantSection;
