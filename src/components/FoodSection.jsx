import React from 'react';

const FoodSection = () => {
    return (
        <section id="food" className="py-20 bg-surface text-secondary">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    {/* Text Content */}
                    <div className="order-2 md:order-1 space-y-6">
                        <h2 className="text-4xl font-bold text-secondary mb-4">
                            Delicious <span className="text-primary">Food</span>
                        </h2>
                        <p className="text-lg leading-relaxed text-gray-700 hyphens-auto break-words">
                            Experience a culinary journey like no other. Our chefs use only the freshest, locally-sourced ingredients to craft dishes that delight the senses. From our signature burgers to our exquisite seafood, every bite is a celebration of flavor.
                        </p>
                        <p className="text-lg leading-relaxed text-gray-700 hyphens-auto break-words">
                            Whether you're craving a hearty meal or a light snack, our diverse menu has something for everyone. We take pride in our presentation and taste, ensuring that your dining experience is nothing short of perfection.
                        </p>
                    </div>

                    {/* Image */}
                    <div className="order-1 md:order-2 h-[400px] md:h-[500px] w-full overflow-hidden rounded-2xl shadow-xl hover:shadow-2xl transition-shadow duration-300">
                        <img
                            src="/assets/pexels-mister-mister-3434523.jpg"
                            alt="Food Spread"
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                            onError={(e) => { e.currentTarget.src = 'https://images.pexels.com/photos/3434523/pexels-photo-3434523.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2'; }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default FoodSection;
