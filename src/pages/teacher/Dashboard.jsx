// frontend/src/pages/teacher/Dashboard.jsx
import React from 'react';
import { Users, CheckSquare, BookOpen, Clock, Calendar, ChevronRight, PlusCircle, FileText, Bell } from 'lucide-react';

const TeacherDashboard = () => {
    // Dynamic Date Generator
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    // Mock Data (We will connect this to PostgreSQL later)
    const teacherProfile = {
        firstName: "Rahul",
        lastName: "Khanna",
        designation: "PGT Physics",
        employeeId: "EMP-2026-01"
    };

    return (
        <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
            
            {/* 1. Welcome Banner */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-schoolSecondary/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none"></div>
                
                <div className="relative z-10">
                    <h1 className="text-2xl md:text-3xl font-bold text-schoolPrimary font-serif mb-1">
                        Welcome back, Mr. {teacherProfile.lastName}!
                    </h1>
                    <p className="text-schoolText text-sm md:text-base">
                        {teacherProfile.designation} | ID: {teacherProfile.employeeId}
                    </p>
                </div>
                
                <div className="relative z-10 bg-schoolBg px-5 py-3 rounded-xl border border-gray-100 flex items-center gap-3">
                    <Calendar className="text-schoolSecondary" size={20} />
                    <div>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">Today's Date</p>
                        <p className="text-sm font-bold text-schoolPrimary">{formattedDate}</p>
                    </div>
                </div>
            </div>

            {/* 2. Key Metrics Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Classes Today */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-sm text-gray-500 font-bold tracking-wide mb-1">CLASSES TODAY</p>
                            <h3 className="text-3xl font-bold text-gray-800">5</h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                            <Clock size={24} />
                        </div>
                    </div>
                    <p className="text-xs font-medium text-blue-600 bg-blue-50 inline-block px-2 py-1 rounded">First class at 08:30 AM</p>
                </div>

                {/* Pending Grading */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-schoolSecondary"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-sm text-gray-500 font-bold tracking-wide mb-1">PENDING GRADING</p>
                            <h3 className="text-3xl font-bold text-gray-800">2</h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-yellow-50 flex items-center justify-center text-schoolSecondary group-hover:scale-110 transition-transform">
                            <CheckSquare size={24} />
                        </div>
                    </div>
                    <p className="text-xs font-medium text-schoolSecondary bg-yellow-50 inline-block px-2 py-1 rounded">Class 10 Physics Unit Test</p>
                </div>

                {/* Student Attendance Avg */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-sm text-gray-500 font-bold tracking-wide mb-1">CLASS 10-A ATTENDANCE</p>
                            <h3 className="text-3xl font-bold text-gray-800">94%</h3>
                        </div>
                        <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                            <Users size={24} />
                        </div>
                    </div>
                    <p className="text-xs font-medium text-green-600 bg-green-50 inline-block px-2 py-1 rounded">As Class Teacher</p>
                </div>

            </div>

            {/* 3. Main Action Area */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left: Today's Teaching Schedule (Spans 2 cols) */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                    <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                        <h3 className="font-bold text-schoolPrimary text-lg">My Schedule</h3>
                    </div>
                    
                    <div className="divide-y divide-gray-100">
                        {[
                            { time: '08:30 AM', class: 'Class 10 - A', subject: 'Physics', room: 'Room 102', status: 'upcoming' },
                            { time: '09:15 AM', class: 'Class 12 - B', subject: 'Adv. Physics', room: 'Physics Lab', status: 'upcoming' },
                            { time: '11:00 AM', class: 'Class 9 - C', subject: 'Science', room: 'Room 204', status: 'pending' },
                        ].map((period, idx) => (
                            <div key={idx} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between hover:bg-gray-50 transition-colors">
                                <div className="flex items-center gap-6">
                                    <div className="w-24 shrink-0">
                                        <p className="font-bold text-schoolPrimary">{period.time}</p>
                                    </div>
                                    <div>
                                        <p className="font-bold text-gray-800 text-base">{period.class}</p>
                                        <p className="text-sm text-schoolText">{period.subject} • {period.room}</p>
                                    </div>
                                </div>
                                <div className="mt-4 sm:mt-0 flex gap-3">
                                    <button className="px-4 py-2 text-sm font-bold text-white bg-schoolPrimary hover:bg-blue-900 rounded-lg transition-colors shadow-sm">
                                        Mark Attendance
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Quick Actions (Spans 1 col) */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                    <h3 className="font-bold text-schoolPrimary text-lg mb-4 border-b border-gray-100 pb-2">Quick Actions</h3>
                    
                    <div className="space-y-3">
                        <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-schoolSecondary hover:bg-yellow-50 group transition-all">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 text-schoolPrimary flex items-center justify-center group-hover:bg-schoolSecondary group-hover:text-white transition-colors">
                                    <FileText size={20} />
                                </div>
                                <span className="font-bold text-gray-700 group-hover:text-schoolPrimary transition-colors">Enter Marks</span>
                            </div>
                            <ChevronRight size={18} className="text-gray-400 group-hover:text-schoolSecondary" />
                        </button>

                        <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-schoolPrimary hover:bg-blue-50 group transition-all">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 text-schoolPrimary flex items-center justify-center group-hover:bg-schoolPrimary group-hover:text-white transition-colors">
                                    <BookOpen size={20} />
                                </div>
                                <span className="font-bold text-gray-700 group-hover:text-schoolPrimary transition-colors">Upload Assignment</span>
                            </div>
                            <PlusCircle size={18} className="text-gray-400 group-hover:text-schoolPrimary" />
                        </button>

                        <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-schoolPrimary hover:bg-blue-50 group transition-all">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 text-schoolPrimary flex items-center justify-center group-hover:bg-schoolPrimary group-hover:text-white transition-colors">
                                    <Bell size={20} />
                                </div>
                                <span className="font-bold text-gray-700 group-hover:text-schoolPrimary transition-colors">Send Notice</span>
                            </div>
                            <PlusCircle size={18} className="text-gray-400 group-hover:text-schoolPrimary" />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default TeacherDashboard;