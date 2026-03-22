import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, ShieldCheck, Trophy, ArrowRight, Calendar, Bell } from 'lucide-react';

const Home = () => {
    return (
        <div className="flex flex-col min-h-screen bg-schoolBg">
            
            {/* 1. Notice Board Marquee - Cleaner, modern look */}
            <div className="bg-schoolSecondary text-white py-2 px-4 text-sm flex items-center shadow-md relative z-20">
                <span className="font-bold flex items-center gap-2 mr-4 shrink-0 bg-white/20 text-white px-3 py-1 rounded-full text-xs tracking-wider">
                    <Bell size={14} /> LATEST UPDATES
                </span>
                <marquee className="flex-1 font-medium tracking-wide">
                    Admissions open for Academic Year 2026-27 for Classes Nursery to IX & XI. &nbsp; | &nbsp; 
                    Term 2 Examination schedule has been published in the Parent Portal. &nbsp; | &nbsp; 
                    Annual Sports Day scheduled for April 12th.
                </marquee>
            </div>

            {/* 2. Cinematic Hero Section */}
            <section className="relative min-h-[85vh] flex items-center justify-center text-center px-6">
                {/* Photographic Background with Overlay */}
                <div 
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop')" }}
                >
                    {/* Deep blue gradient overlay to ensure text readability */}
                    <div className="absolute inset-0 bg-gradient-to-r from-schoolPrimary/95 via-schoolPrimary/80 to-schoolPrimary/90 mix-blend-multiply"></div>
                </div>

                <div className="max-w-4xl mx-auto relative z-10 text-white mt-12">
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm text-sm font-semibold tracking-widest mb-6">
                        ESTD. 1998
                    </span>
                    <h1 className="text-5xl md:text-7xl font-serif font-bold mb-6 leading-tight drop-shadow-lg">
                        Welcome to <br/> Saraswati Vidya Mandir
                    </h1>
                    <p className="text-xl md:text-2xl mb-10 font-light text-blue-100 max-w-2xl mx-auto drop-shadow">
                        Nurturing Character, Inspiring Excellence, and Shaping the Leaders of Tomorrow in a secure, modern campus.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link to="/admissions" className="bg-schoolSecondary hover:bg-yellow-500 text-white font-bold py-4 px-8 rounded-lg shadow-xl transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 text-lg">
                            Apply for Admission <ArrowRight size={20} />
                        </Link>
                        <Link to="/login" className="bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white hover:text-schoolPrimary font-bold py-4 px-8 rounded-lg shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-lg">
                            Access Portal
                        </Link>
                    </div>
                </div>
                
                {/* Decorative Bottom Wave/Curve (Optional but premium) */}
                <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none z-10">
                    <svg className="relative block w-[calc(100%+1.3px)] h-[50px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
                        <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,130.61,200.7,125.7,264.4,121.1,321.39,56.44,321.39,56.44Z" className="fill-schoolBg"></path>
                    </svg>
                </div>
            </section>

            {/* 3. Floating Quick Action Cards (Pulls up slightly over the hero) */}
            <section className="max-w-7xl mx-auto w-full px-6 -mt-16 relative z-20 mb-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-schoolPrimary hover:-translate-y-2 transition-transform duration-300">
                        <BookOpen className="text-schoolSecondary w-10 h-10 mb-4" />
                        <h3 className="text-xl font-bold mb-2 text-schoolPrimary">Academic Excellence</h3>
                        <p className="text-schoolText text-sm leading-relaxed">Rigorous CBSE curriculum designed to foster critical thinking and creativity with modern teaching aids.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-schoolSecondary hover:-translate-y-2 transition-transform duration-300">
                        <Trophy className="text-schoolPrimary w-10 h-10 mb-4" />
                        <h3 className="text-xl font-bold mb-2 text-schoolPrimary">Holistic Development</h3>
                        <p className="text-schoolText text-sm leading-relaxed">Robust sports programs, arts, and cultural clubs to ensure the complete personality growth of every student.</p>
                    </div>
                    <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-schoolPrimary hover:-translate-y-2 transition-transform duration-300">
                        <ShieldCheck className="text-schoolSecondary w-10 h-10 mb-4" />
                        <h3 className="text-xl font-bold mb-2 text-schoolPrimary">Safe Environment</h3>
                        <p className="text-schoolText text-sm leading-relaxed">Highly secure, CCTV-monitored campus with a dedicated, GPS-tracked transport fleet for your child's safety.</p>
                    </div>
                </div>
            </section>

            {/* 4. Principal's Message */}
            <section className="py-16 px-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div className="relative">
                    {/* Image with decorative background square */}
                    <div className="absolute inset-0 bg-schoolSecondary rounded-2xl transform translate-x-4 translate-y-4"></div>
                    <img 
                        src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=2070&auto=format&fit=crop" 
                        alt="School Building" 
                        className="relative z-10 rounded-2xl shadow-2xl w-full object-cover h-[400px]"
                    />
                </div>
                
                <div>
                    <h2 className="text-sm font-bold text-schoolSecondary tracking-widest uppercase mb-2">From the Principal's Desk</h2>
                    <h3 className="text-4xl font-serif font-bold text-schoolPrimary mb-6">Partnering in your child's educational journey.</h3>
                    <p className="text-schoolText leading-relaxed mb-6 text-lg">
                        At Saraswati Vidya Mandir, we believe that education is not merely the accumulation of facts, but the preparation of life itself. For over two decades, our institution has stood as a beacon of academic rigor, cultural values, and moral integrity.
                    </p>
                    <p className="text-schoolText leading-relaxed mb-8">
                        Our dedicated faculty ensures that every child is provided with a safe, nurturing environment to discover their true potential. We invite you to partner with us.
                    </p>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-full overflow-hidden">
                            <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=100&auto=format&fit=crop" alt="Principal" className="w-full h-full object-cover"/>
                        </div>
                        <div>
                            <p className="font-bold text-schoolPrimary font-serif">Dr. R. K. Sharma</p>
                            <p className="text-sm text-schoolText">Principal, SVM</p>
                        </div>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Home;