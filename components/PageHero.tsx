import React from 'react';

interface PageHeroProps {
    lang: 'en' | 'ar';
    title: string;
    subtitle: string;
    image: string;
    className?: string;
}

const PageHero: React.FC<PageHeroProps> = ({ lang, title, subtitle, image, className = '' }) => {
    return (
        <div className={`relative bg-blue-50/50 py-20 lg:py-28 overflow-hidden ${className}`}>
            <div className="container mx-auto px-4 lg:px-20 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                {/* Text Content - Right Side (in RTL) */}
                <div className="flex flex-col items-start text-start animate-fadeIn">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 border border-blue-200 text-blue-700 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
                        <span className="w-2 h-2 rounded-full bg-blue-600"></span>
                        Kaza Meza
                    </div>
                    <h1 className="text-4xl lg:text-6xl font-black text-slate-900 mb-6 tracking-tight leading-tight">
                        {title}
                    </h1>
                    <p className="text-lg text-slate-500 max-w-lg leading-relaxed font-bold">
                        {subtitle}
                    </p>
                </div>

                {/* Hero Image - Left Side (in RTL) */}
                <div className="relative animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                    <div className="absolute inset-0 bg-blue-600 rounded-[2.5rem] -rotate-2 opacity-5 translate-y-2"></div>
                    <img
                        src={image}
                        alt={title}
                        className="relative rounded-[2.5rem] shadow-xl object-cover w-full h-[350px] lg:h-[400px] hover:scale-[1.01] transition-transform duration-700"
                    />
                </div>

            </div>

            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-white rounded-full blur-3xl opacity-60 translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-100 rounded-full blur-3xl opacity-40 -translate-x-1/2 translate-y-1/2"></div>
            </div>
        </div>
    );
};

export default PageHero;
