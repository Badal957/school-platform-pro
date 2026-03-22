import React from 'react';
import { Target, Eye, Award, Users, BookOpen, Heart, Shield } from 'lucide-react';

const About = () => {
    return (
        <div className="flex flex-col min-h-screen bg-schoolBg">
            
            {/* 1. Page Hero Section (Smaller than Home, but still graphical) */}
            <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center px-6">
                <div 
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1541339907198-e08756dedf3f?q=80&w=2070&auto=format&fit=crop')" }}
                >
                    <div className="absolute inset-0 bg-schoolPrimary/85 mix-blend-multiply"></div>
                </div>
                
                <div className="relative z-10 text-white mt-8">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 drop-shadow-lg">
                        About Our Institution
                    </h1>
                    <p className="text-lg text-blue-100 max-w-2xl mx-auto flex items-center justify-center gap-2">
                        <span className="hover:text-schoolSecondary cursor-pointer">Home</span> 
                        <span>/</span> 
                        <span className="text-schoolSecondary font-medium">About Us</span>
                    </p>
                </div>
            </section>

            {/* 2. Our Legacy / History Section */}
            <section className="py-20 px-6 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <h2 className="text-sm font-bold text-schoolSecondary tracking-widest uppercase mb-2">Our Legacy</h2>
                    <h3 className="text-3xl md:text-4xl font-serif font-bold text-schoolPrimary mb-6">
                        Over 25 Years of Educational Excellence
                    </h3>
                    <p className="text-schoolText leading-relaxed mb-4 text-justify">
                        Founded in 1998, Saraswati Vidya Mandir began with a simple yet profound vision: to provide quality, value-based education that is accessible and transformative. What started as a modest building with 150 students has now blossomed into a premier CBSE-affiliated institution.
                    </p>
                    <p className="text-schoolText leading-relaxed mb-6 text-justify">
                        We believe in honoring our deep-rooted Indian cultural values while embracing modern, global educational practices. Our alumni are spread across the globe, serving as doctors, engineers, civil servants, and leaders, bearing testimony to the strong foundation laid within these walls.
                    </p>
                    
                    <div className="grid grid-cols-2 gap-6 mt-8">
                        <div className="border-l-4 border-schoolSecondary pl-4">
                            <h4 className="text-3xl font-bold text-schoolPrimary">1998</h4>
                            <p className="text-sm text-schoolText font-medium">Year Established</p>
                        </div>
                        <div className="border-l-4 border-schoolSecondary pl-4">
                            <h4 className="text-3xl font-bold text-schoolPrimary">2500+</h4>
                            <p className="text-sm text-schoolText font-medium">Active Students</p>
                        </div>
                    </div>
                </div>

                <div className="relative">
                    {/* Decorative offset border */}
                    <div className="absolute inset-0 border-4 border-schoolSecondary rounded-2xl transform translate-x-4 translate-y-4"></div>
                    <img 
                        src="https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=2070&auto=format&fit=crop" 
                        alt="Students in classroom" 
                        className="relative z-10 rounded-2xl shadow-xl w-full object-cover h-[450px]"
                    />
                </div>
            </section>

            {/* 3. Vision & Mission (Distinct background to break up the page) */}
            <section className="bg-schoolPrimary py-20 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
                    
                    {/* Vision Card */}
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-2xl text-white hover:bg-white/15 transition duration-300">
                        <Eye className="w-12 h-12 text-schoolSecondary mb-6" />
                        <h3 className="text-2xl font-serif font-bold mb-4">Our Vision</h3>
                        <p className="text-blue-100 leading-relaxed text-lg">
                            To be a center of excellence in education, forging character, and empowering students to become compassionate, responsible, and innovative global citizens who contribute meaningfully to society.
                        </p>
                    </div>

                    {/* Mission Card */}
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-10 rounded-2xl text-white hover:bg-white/15 transition duration-300">
                        <Target className="w-12 h-12 text-schoolSecondary mb-6" />
                        <h3 className="text-2xl font-serif font-bold mb-4">Our Mission</h3>
                        <p className="text-blue-100 leading-relaxed text-lg">
                            To provide a stimulating learning environment with a technological orientation, maximizing individual potential and ensuring students of all ability levels are well equipped to meet the challenges of education, work, and life.
                        </p>
                    </div>

                </div>
            </section>

            {/* 4. Core Values Grid */}
            <section className="py-20 px-6 max-w-7xl mx-auto w-full">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold text-schoolSecondary tracking-widest uppercase mb-2">What We Stand For</h2>
                    <h3 className="text-3xl md:text-4xl font-serif font-bold text-schoolPrimary">Our Core Values</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: <Award className="w-8 h-8"/>, title: "Excellence", desc: "Striving for the highest standards in academics and co-curriculars." },
                        { icon: <Shield className="w-8 h-8"/>, title: "Integrity", desc: "Fostering honesty, moral courage, and strong ethical principles." },
                        { icon: <Users className="w-8 h-8"/>, title: "Inclusivity", desc: "Creating a diverse community where every individual is respected." },
                        { icon: <Heart className="w-8 h-8"/>, title: "Compassion", desc: "Encouraging empathy and a lifelong desire to serve the community." },
                    ].map((value, index) => (
                        <div key={index} className="bg-white p-8 rounded-xl shadow-md border border-gray-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-center group">
                            <div className="w-16 h-16 bg-blue-50 text-schoolPrimary rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-schoolPrimary group-hover:text-white transition-colors duration-300">
                                {value.icon}
                            </div>
                            <h4 className="text-xl font-bold text-schoolPrimary mb-3">{value.title}</h4>
                            <p className="text-schoolText text-sm leading-relaxed">{value.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default About;