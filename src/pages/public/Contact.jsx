import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const Contact = () => {
    // Basic state to handle form submission UI
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // In a real app, you would send this to your Node.js backend here
        setIsSubmitted(true);
        setTimeout(() => setIsSubmitted(false), 5000); // Reset after 5 seconds
    };

    return (
        <div className="flex flex-col min-h-screen bg-schoolBg">
            
            {/* 1. Page Hero Section */}
            <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center px-6">
                <div 
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1577563908411-5077b6dc7624?q=80&w=2070&auto=format&fit=crop')" }}
                >
                    <div className="absolute inset-0 bg-schoolPrimary/85 mix-blend-multiply"></div>
                </div>
                
                <div className="relative z-10 text-white mt-8">
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 drop-shadow-lg">
                        Get in Touch
                    </h1>
                    <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                        Have questions about admissions, fees, or our curriculum? Our administrative team is here to help.
                    </p>
                </div>
            </section>

            {/* 2. Main Contact Section (Form + Info) */}
            <section className="py-20 px-6 max-w-7xl mx-auto w-full">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    
                    {/* Left Side: Enquiry Form (Takes up 2/3 space on large screens) */}
                    <div className="lg:col-span-2 bg-white p-8 md:p-10 rounded-2xl shadow-lg border border-gray-100">
                        <h2 className="text-3xl font-serif font-bold text-schoolPrimary mb-2">Send us a Message</h2>
                        <p className="text-schoolText mb-8">Fill out the form below and we will get back to you within 24 working hours.</p>

                        {isSubmitted ? (
                            <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-lg text-center">
                                <h3 className="text-xl font-bold mb-2">Thank you for reaching out!</h3>
                                <p>Your message has been successfully sent. Our team will contact you shortly.</p>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-schoolPrimary mb-2">Parent/Guardian Name *</label>
                                        <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-schoolSecondary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" placeholder="John Doe" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-schoolPrimary mb-2">Email Address *</label>
                                        <input type="email" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-schoolSecondary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" placeholder="john@example.com" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-schoolPrimary mb-2">Phone Number *</label>
                                        <input type="tel" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-schoolSecondary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" placeholder="+91 98765 43210" />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-schoolPrimary mb-2">Enquiry Type *</label>
                                        <select required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-schoolSecondary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white text-schoolText">
                                            <option value="">Select a category</option>
                                            <option value="admission">Admissions 2026-27</option>
                                            <option value="fee">Fee & Payments</option>
                                            <option value="transport">Transport & Routes</option>
                                            <option value="general">General Enquiry</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-schoolPrimary mb-2">Your Message *</label>
                                    <textarea required rows="5" className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-schoolSecondary focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white resize-none" placeholder="How can we help you?"></textarea>
                                </div>

                                <button type="submit" className="bg-schoolPrimary hover:bg-blue-900 text-white font-bold py-4 px-8 rounded-lg shadow-md transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-2 w-full md:w-auto">
                                    Send Message <Send size={18} />
                                </button>
                            </form>
                        )}
                    </div>

                    {/* Right Side: Contact Info & Map (Takes up 1/3 space) */}
                    <div className="lg:col-span-1 space-y-8">
                        
                        {/* Quick Info Cards */}
                        <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100">
                            <h3 className="text-xl font-bold text-schoolPrimary mb-6 border-b border-gray-100 pb-4">Contact Information</h3>
                            
                            <div className="space-y-6">
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 text-schoolPrimary flex items-center justify-center shrink-0">
                                        <MapPin size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-schoolPrimary text-sm">School Campus</p>
                                        <p className="text-schoolText text-sm leading-relaxed mt-1">123 Education Boulevard,<br/>Knowledge Park Phase II,<br/>New Delhi, 110016</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 text-schoolPrimary flex items-center justify-center shrink-0">
                                        <Phone size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-schoolPrimary text-sm">Phone Numbers</p>
                                        <p className="text-schoolText text-sm mt-1">+91 98765 43210 (Admissions)</p>
                                        <p className="text-schoolText text-sm">+91 11 2345 6789 (Reception)</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-blue-50 text-schoolPrimary flex items-center justify-center shrink-0">
                                        <Mail size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-schoolPrimary text-sm">Email Addresses</p>
                                        <p className="text-schoolText text-sm mt-1">info@svm-school.edu.in</p>
                                        <p className="text-schoolText text-sm">admissions@svm-school.edu.in</p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 rounded-full bg-yellow-50 text-schoolSecondary flex items-center justify-center shrink-0">
                                        <Clock size={20} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-schoolPrimary text-sm">Office Hours</p>
                                        <p className="text-schoolText text-sm mt-1">Monday - Friday: 8:00 AM - 3:00 PM</p>
                                        <p className="text-schoolText text-sm">Saturday: 8:00 AM - 12:30 PM</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="bg-gray-200 rounded-2xl shadow-inner border border-gray-300 h-64 w-full flex flex-col items-center justify-center text-gray-500 relative overflow-hidden group">
                            <MapPin size={32} className="mb-2 opacity-50 group-hover:scale-110 transition-transform duration-300" />
                            <span className="font-medium">Google Maps Embed Placeholder</span>
                            <div className="absolute inset-0 bg-schoolPrimary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </div>

                    </div>

                </div>
            </section>

        </div>
    );
};

export default Contact;