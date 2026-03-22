import React from 'react';
import { Link } from 'react-router-dom';
import { ClipboardList, FileCheck, Users, GraduationCap, Download, ArrowRight, HelpCircle } from 'lucide-react';

const Admissions = () => {
    return (
        <div className="flex flex-col min-h-screen bg-schoolBg">
            
            {/* 1. Page Hero Section */}
            <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center text-center px-6">
                <div 
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: "url('https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2064&auto=format&fit=crop')" }}
                >
                    <div className="absolute inset-0 bg-schoolPrimary/85 mix-blend-multiply"></div>
                </div>
                
                <div className="relative z-10 text-white mt-8">
                    <span className="inline-block py-1 px-3 rounded-full bg-schoolSecondary text-white text-xs font-bold tracking-widest mb-4">
                        SESSION 2026-27
                    </span>
                    <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 drop-shadow-lg">
                        Admissions Open
                    </h1>
                    <p className="text-lg text-blue-100 max-w-2xl mx-auto">
                        Join the Saraswati Vidya Mandir family. Discover our admission process, eligibility criteria, and important dates.
                    </p>
                </div>
            </section>

            {/* 2. The Admission Process (Step-by-Step) */}
            <section className="py-20 px-6 max-w-7xl mx-auto w-full">
                <div className="text-center mb-16">
                    <h2 className="text-sm font-bold text-schoolSecondary tracking-widest uppercase mb-2">How to Apply</h2>
                    <h3 className="text-3xl md:text-4xl font-serif font-bold text-schoolPrimary">4-Step Admission Process</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
                    {/* Connecting line for desktop */}
                    <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-blue-100 -z-10 transform -translate-y-1/2"></div>
                    
                    {[
                        { step: "01", icon: <ClipboardList />, title: "Online Registration", desc: "Fill out the online enquiry form and pay the non-refundable registration fee." },
                        { step: "02", icon: <Users />, title: "Campus Interaction", desc: "Both parents and the child will be invited for a brief interaction with the academic head." },
                        { step: "03", icon: <FileCheck />, title: "Document Verification", desc: "Submit the required documents including birth certificate, past mark sheets, and photographs." },
                        { step: "04", icon: <GraduationCap />, title: "Fee Payment", desc: "Upon selection, secure the admission by paying the admission fee and first quarter tuition." },
                    ].map((item, index) => (
                        <div key={index} className="bg-white p-8 rounded-xl shadow-lg border-t-4 border-schoolPrimary relative group hover:-translate-y-2 transition-transform duration-300">
                            <div className="absolute -top-5 -right-5 w-12 h-12 bg-schoolSecondary text-white rounded-full flex items-center justify-center font-bold text-xl shadow-md border-4 border-white">
                                {item.step}
                            </div>
                            <div className="text-schoolPrimary w-12 h-12 mb-6 bg-blue-50 rounded-full flex items-center justify-center group-hover:bg-schoolPrimary group-hover:text-white transition-colors duration-300">
                                {item.icon}
                            </div>
                            <h4 className="text-xl font-bold text-schoolPrimary mb-3">{item.title}</h4>
                            <p className="text-schoolText text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* 3. Eligibility & Documents (Split Layout) */}
            <section className="bg-white py-20 px-6 border-t border-gray-100">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
                    
                    {/* Eligibility Table */}
                    <div>
                        <h3 className="text-2xl font-serif font-bold text-schoolPrimary mb-6 flex items-center gap-3">
                            <span className="w-8 h-1 bg-schoolSecondary"></span>
                            Age Eligibility (As of 31st March 2026)
                        </h3>
                        <div className="overflow-hidden rounded-lg border border-gray-200 shadow-sm">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-schoolPrimary text-white">
                                    <tr>
                                        <th className="px-6 py-4 font-medium">Class</th>
                                        <th className="px-6 py-4 font-medium">Minimum Age</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-200">
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-bold text-schoolPrimary">Nursery</td>
                                        <td className="px-6 py-4 text-schoolText">3+ Years</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50 bg-gray-50/50">
                                        <td className="px-6 py-4 font-bold text-schoolPrimary">KG / Prep</td>
                                        <td className="px-6 py-4 text-schoolText">4+ Years</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50">
                                        <td className="px-6 py-4 font-bold text-schoolPrimary">Class I</td>
                                        <td className="px-6 py-4 text-schoolText">5.5+ Years</td>
                                    </tr>
                                    <tr className="hover:bg-gray-50 bg-gray-50/50">
                                        <td className="px-6 py-4 font-bold text-schoolPrimary">Class II to IX</td>
                                        <td className="px-6 py-4 text-schoolText">Based on previous class passing certificate</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Required Documents */}
                    <div>
                        <h3 className="text-2xl font-serif font-bold text-schoolPrimary mb-6 flex items-center gap-3">
                            <span className="w-8 h-1 bg-schoolSecondary"></span>
                            Required Documents
                        </h3>
                        <ul className="space-y-4">
                            {[
                                "Copy of Birth Certificate issued by Municipal Corporation.",
                                "Latest passport-size photographs of the student and parents.",
                                "Aadhar Card copy of the student and parents.",
                                "Original Transfer Certificate (TC) from the previous school (Class II onwards).",
                                "Photocopy of the previous year's report card.",
                                "Proof of Residence (Electricity Bill, Rent Agreement, or Passport)."
                            ].map((doc, idx) => (
                                <li key={idx} className="flex items-start gap-3 p-4 bg-schoolBg rounded-lg border border-gray-100 hover:border-schoolSecondary transition-colors">
                                    <div className="mt-0.5 text-schoolSecondary">
                                        <FileCheck size={18} />
                                    </div>
                                    <span className="text-schoolText text-sm font-medium">{doc}</span>
                                </li>
                            ))}
                        </ul>
                        
                        <button className="mt-8 flex items-center gap-2 text-schoolPrimary font-bold hover:text-schoolSecondary transition-colors">
                            <Download size={18} /> Download Admission Brochure PDF
                        </button>
                    </div>

                </div>
            </section>

            {/* 4. Final CTA */}
            <section className="bg-schoolPrimary py-16 px-6 text-center">
                <div className="max-w-3xl mx-auto text-white">
                    <h2 className="text-3xl font-serif font-bold mb-6">Ready to apply?</h2>
                    <p className="text-blue-100 mb-8 text-lg">
                        The registration portal for the 2026-27 academic session is currently open. Seats are limited and are allotted on a first-come, first-served basis post-interaction.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <button className="bg-schoolSecondary hover:bg-yellow-500 text-white font-bold py-4 px-10 rounded-lg shadow-xl transition-all duration-300 transform hover:-translate-y-1 text-lg flex items-center justify-center gap-2">
                            Fill Enquiry Form <ArrowRight size={20} />
                        </button>
                        <Link to="/contact" className="bg-transparent border-2 border-white/30 hover:border-white text-white font-bold py-4 px-10 rounded-lg transition-all duration-300 text-lg flex items-center justify-center gap-2">
                            <HelpCircle size={20} /> Contact Helpdesk
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    );
};

export default Admissions;