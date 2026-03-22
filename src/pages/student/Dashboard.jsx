// frontend/src/pages/student/Dashboard.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { TrendingUp, BookOpen, PenTool, AlertCircle, ChevronRight, Calendar } from 'lucide-react';

const StudentDashboard = () => {
    // 1. Setup State for Real Data
    const [dashboardData, setDashboardData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    // 2. Dynamic Date Generator (Always shows today's actual date)
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    // 3. Fetch Real Data from PostgreSQL via Node backend
    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const response = await axios.get('http://localhost:5000/api/student/dashboard');
                setDashboardData(response.data);
            } catch (err) {
                console.error("Failed to fetch dashboard:", err);
                setError("Unable to load dashboard data.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchDashboard();
    }, []);

    // 4. Loading & Error States
    if (isLoading) {
        return (
            <div className="min-h-[50vh] flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-schoolPrimary"></div>
            </div>
        );
    }

    if (error) return <div className="text-red-500 font-bold text-center mt-10">{error}</div>;

    // 5. The Main UI Structure
    return (
        <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
            
            {/* 1. Welcome Banner */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-schoolPrimary/5 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none"></div>
                
                <div className="relative z-10">
                    {/* DYNAMIC: Replaced hardcoded "Aarav" with the database variable */}
                    <h1 className="text-2xl md:text-3xl font-bold text-schoolPrimary font-serif mb-1">
                        Welcome back, {dashboardData.profile.firstName}!
                    </h1>
                    <p className="text-schoolText text-sm md:text-base">
                        Class {dashboardData.profile.className}-{dashboardData.profile.sectionName} | Here is your academic summary for today.
                    </p>
                </div>
                
                <div className="relative z-10 bg-schoolBg px-5 py-3 rounded-xl border border-gray-100 flex items-center gap-3">
                    <Calendar className="text-schoolSecondary" size={20} />
                    <div>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Today's Date</p>
                        {/* DYNAMIC: Replaced hardcoded date with generated date */}
                        <p className="text-sm font-bold text-schoolPrimary">{formattedDate}</p>
                    </div>
                </div>
            </div>

            {/* 2. Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Attendance Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-sm text-gray-500 font-bold tracking-wide mb-1">TOTAL ATTENDANCE</p>
                            {/* DYNAMIC: Real attendance percentage */}
                            <h3 className="text-3xl font-bold text-gray-800">{dashboardData.metrics.attendance}%</h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                            <TrendingUp size={24} />
                        </div>
                    </div>
                    <p className="text-xs font-medium text-green-600 bg-green-50 inline-block px-2 py-1 rounded">↑ Up to date</p>
                </div>

                {/* Pending Assignments Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-schoolSecondary"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-sm text-gray-500 font-bold tracking-wide mb-1">PENDING HOMEWORK</p>
                            {/* DYNAMIC: Real homework count */}
                            <h3 className="text-3xl font-bold text-gray-800">{dashboardData.metrics.pendingHomework}</h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center text-schoolSecondary group-hover:scale-110 transition-transform">
                            <BookOpen size={24} />
                        </div>
                    </div>
                    <p className="text-xs font-medium text-schoolSecondary bg-yellow-50 inline-block px-2 py-1 rounded">Due this week</p>
                </div>

                {/* Upcoming Exam Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-schoolPrimary"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-sm text-gray-500 font-bold tracking-wide mb-1">NEXT EXAMINATION</p>
                            {/* DYNAMIC: Real next exam name */}
                            <h3 className="text-xl font-bold text-gray-800 mt-1">{dashboardData.metrics.nextExam}</h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-schoolPrimary group-hover:scale-110 transition-transform">
                            <PenTool size={24} />
                        </div>
                    </div>
                    <p className="text-xs font-medium text-schoolPrimary bg-blue-50 inline-block px-2 py-1 rounded">Preparation starts now</p>
                </div>

            </div>

            {/* 3. Main Data Area (Split Columns) - KEEPING YOUR EXACT LAYOUT */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left: Today's Timetable (Spans 2 cols) */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                        <h3 className="font-bold text-schoolPrimary text-lg">Today's Schedule</h3>
                        <button className="text-sm font-bold text-schoolSecondary hover:text-yellow-600 flex items-center">
                            View Full <ChevronRight size={16} />
                        </button>
                    </div>
                    
                    <div className="divide-y divide-gray-100">
                        {[
                            { time: '08:30 AM', duration: '45 mins', subject: 'Mathematics', teacher: 'Mr. R. Khanna', room: 'Room 102', active: true },
                            { time: '09:15 AM', duration: '45 mins', subject: 'Physics', teacher: 'Mrs. S. Gupta', room: 'Physics Lab', active: false },
                            { time: '10:00 AM', duration: '45 mins', subject: 'English Lit.', teacher: 'Ms. P. Desai', room: 'Room 102', active: false },
                        ].map((period, idx) => (
                            <div key={idx} className={`px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between transition-colors ${period.active ? 'bg-blue-50/50' : 'hover:bg-gray-50'}`}>
                                <div className="flex items-center gap-6">
                                    <div className="w-24 shrink-0">
                                        <p className={`font-bold ${period.active ? 'text-schoolPrimary' : 'text-gray-800'}`}>{period.time}</p>
                                        <p className="text-xs text-gray-500">{period.duration}</p>
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800 text-base">{period.subject}</p>
                                        <p className="text-sm text-schoolText">{period.teacher}</p>
                                    </div>
                                </div>
                                <div className="mt-3 sm:mt-0">
                                    <span className="text-xs font-bold bg-gray-100 text-gray-600 px-3 py-1.5 rounded-lg border border-gray-200">
                                        {period.room}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Notice Board (Spans 1 col) */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex flex-col h-full">
                    <div className="px-6 py-5 border-b border-gray-100 bg-schoolPrimary rounded-t-2xl">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            <AlertCircle size={18} /> Notice Board
                        </h3>
                    </div>
                    
                    <div className="p-0 divide-y divide-gray-100 flex-1">
                        <div className="p-5 hover:bg-gray-50 transition cursor-pointer">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-[10px] font-bold text-schoolSecondary bg-yellow-50 border border-yellow-100 px-2 py-0.5 rounded uppercase tracking-wider">Exam</span>
                                <span className="text-xs text-gray-400 font-medium">Today</span>
                            </div>
                            <p className="text-sm font-bold text-gray-800 mb-1">Pre-Board Date Sheet Published</p>
                            <p className="text-xs text-schoolText line-clamp-2 leading-relaxed">The date sheet for Class 10 Pre-Board examinations has been uploaded to the document center.</p>
                        </div>

                        <div className="p-5 hover:bg-gray-50 transition cursor-pointer">
                            <div className="flex justify-between items-start mb-2">
                                <span className="text-[10px] font-bold text-schoolPrimary bg-blue-50 border border-blue-100 px-2 py-0.5 rounded uppercase tracking-wider">Event</span>
                                <span className="text-xs text-gray-400 font-medium">12 Mar</span>
                            </div>
                            <p className="text-sm font-bold text-gray-800 mb-1">Annual Sports Day Registration</p>
                            <p className="text-xs text-schoolText line-clamp-2 leading-relaxed">Students interested in participating in the track events must register with their class teacher.</p>
                        </div>
                    </div>
                    
                    <div className="p-4 bg-gray-50 border-t border-gray-100 text-center rounded-b-2xl mt-auto">
                        <button className="text-sm text-schoolPrimary font-bold hover:text-schoolSecondary transition-colors">
                            View All Circulars
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default StudentDashboard;