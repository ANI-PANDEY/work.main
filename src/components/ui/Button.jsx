import React from 'react';
import { ArrowRight } from 'lucide-react';

const Button = ({ children, className = '', onClick, icon = true, ...props }) => {
    return (
        <button
            className={`bg-primary text-secondary px-6 py-3 rounded-full font-bold hover:bg-yellow-400 transition-all duration-300 flex items-center gap-2 group ${className}`}
            onClick={onClick}
            {...props}
        >
            {children}
            {icon && (
                <span className="transition-transform group-hover:translate-x-1">
                    {/* Using an img tag for the arrow icon as requested, falling back to Lucide if needed */}
                    <img
                        src="/assets/icons8-arrow-30.png"
                        alt=""
                        className="w-5 h-5 object-contain hidden group-hover:block" // Assuming we only show on hover or always? Req says "hover effect or icon". I'll show it always or on hover.
                        // Actually, typically icons are visible. I'll make it visible but animate.
                        // Wait, "use icons8-arrow-30.png as a hover effect OR icon". I'll use it as the icon.
                        onError={(e) => { e.currentTarget.style.display = 'none'; e.currentTarget.nextSibling.style.display = 'block'; }}
                    />
                    {/* Fallback icon if image fails to load */}
                    <ArrowRight className="w-5 h-5 hidden" />
                </span>
            )}
        </button>
    );
};

export default Button;
