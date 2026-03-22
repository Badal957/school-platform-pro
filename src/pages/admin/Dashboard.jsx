// frontend/src/pages/admin/Dashboard.jsx
import React from 'react';
import { 
    Users, GraduationCap, IndianRupee, Bell, 
    Settings, Activity, UserPlus, ChevronRight, FileText 
} from 'lucide-react';

const AdminDashboard = () => {
    // Dynamic Date Generator
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-GB', {
        weekday: 'short',
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    return (
        <div className="max-w-7xl mx-auto space-y-6 animate-fade-in">
            
            {/* 1. Welcome Banner */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-schoolPrimary/10 rounded-full -translate-y-1/2 translate-x-1/3 blur-3xl pointer-events-none"></div>
                
                <div className="relative z-10">
                    <h1 className="text-2xl md:text-3xl font-bold text-schoolPrimary font-serif mb-1">
                        System Administration
                    </h1>
                    <p className="text-schoolText text-sm md:text-base">
                        Overview of Saraswati Vidya Mandir operations and metrics.
                    </p>
                </div>
                
                <div className="relative z-10 bg-schoolBg px-5 py-3 rounded-xl border border-gray-100 flex items-center gap-3">
                    <Activity className="text-schoolSecondary animate-pulse" size={20} />
                    <div>
                        <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">System Status</p>
                        <p className="text-sm font-bold text-green-600">All Systems Normal</p>
                    </div>
                </div>
            </div>

            {/* 2. High-Level Metrics Grid (4 columns for Admin) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                
                {/* Total Students Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-500"></div>
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <p className="text-[11px] text-gray-500 font-bold tracking-wide mb-1">TOTAL STUDENTS</p>
                            <h3 className="text-2xl font-bold text-gray-800">2,543</h3>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 group-hover:scale-110 transition-transform">
                            <GraduationCap size={20} />
                        </div>
                    </div>
                    <p className="text-xs font-medium text-green-600">↑ 124 this session</p>
                </div>

                {/* Total Staff Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-purple-500"></div>
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <p className="text-[11px] text-gray-500 font-bold tracking-wide mb-1">TOTAL STAFF</p>
                            <h3 className="text-2xl font-bold text-gray-800">142</h3>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform">
                            <Users size={20} />
                        </div>
                    </div>
                    <p className="text-xs font-medium text-purple-600">98% present today</p>
                </div>

                {/* Fee Collection Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-green-500"></div>
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <p className="text-[11px] text-gray-500 font-bold tracking-wide mb-1">FEE COLLECTION (MTH)</p>
                            <h3 className="text-2xl font-bold text-gray-800">₹8.4L</h3>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center text-green-600 group-hover:scale-110 transition-transform">
                            <IndianRupee size={20} />
                        </div>
                    </div>
                    <p className="text-xs font-medium text-green-600">↑ 15% vs last month</p>
                </div>

                {/* Active Notices Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-schoolSecondary"></div>
                    <div className="flex justify-between items-start mb-2">
                        <div>
                            <p className="text-[11px] text-gray-500 font-bold tracking-wide mb-1">ACTIVE NOTICES</p>
                            <h3 className="text-2xl font-bold text-gray-800">7</h3>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-yellow-50 flex items-center justify-center text-schoolSecondary group-hover:scale-110 transition-transform">
                            <Bell size={20} />
                        </div>
                    </div>
                    <p className="text-xs font-medium text-schoolSecondary">3 require approval</p>
                </div>

            </div>

            {/* 3. Main Data Area (Split Columns) */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Left: Recent Activity Log (Spans 2 cols) */}
                <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden flex flex-col h-[400px]">
                    <div className="px-6 py-5 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
                        <h3 className="font-bold text-schoolPrimary text-lg">Recent System Activity</h3>
                        <button className="text-sm font-bold text-schoolSecondary hover:text-yellow-600 flex items-center">
                            View Logs <ChevronRight size={16} />
                        </button>
                    </div>
                    
                    <div className="divide-y divide-gray-100 flex-1 overflow-y-auto">
                        {[
                            { time: '10 mins ago', user: 'Rahul Khanna (Teacher)', action: 'Updated marks for Class 10 Physics', type: 'academic' },
                            { time: '1 hour ago', user: 'System Auto', action: 'Generated daily attendance report', type: 'system' },
                            { time: '2 hours ago', user: 'Vikram Sharma (Parent)', action: 'Paid Q1 Tuition Fee via Gateway', type: 'finance' },
                            { time: '3 hours ago', user: 'Admin User', action: 'Created new teacher account (EMP-2026-05)', type: 'admin' },
                            { time: '5 hours ago', user: 'Priya Desai (Teacher)', action: 'Published new assignment for Class 9', type: 'academic' },
                        ].map((log, idx) => (
                            <div key={idx} className="px-6 py-4 hover:bg-gray-50 transition-colors flex items-start gap-4">
                                <div className={`w-2 h-2 mt-2 rounded-full shrink-0 ${
                                    log.type === 'finance' ? 'bg-green-500' : 
                                    log.type === 'admin' ? 'bg-purple-500' : 
                                    log.type === 'system' ? 'bg-gray-400' : 'bg-blue-500'
                                }`}></div>
                                <div>
                                    <p className="text-sm font-bold text-gray-800">{log.action}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-xs text-schoolPrimary font-medium">{log.user}</p>
                                        <span className="text-gray-300">•</span>
                                        <p className="text-xs text-gray-500">{log.time}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right: Quick Management Actions (Spans 1 col) */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 flex flex-col h-[400px]">
                    <h3 className="font-bold text-schoolPrimary text-lg mb-4 border-b border-gray-100 pb-2">Management Toolkit</h3>
                    
                    <div className="space-y-3 flex-1">
                        <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-schoolPrimary hover:bg-blue-50 group transition-all">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-blue-50 text-schoolPrimary flex items-center justify-center group-hover:bg-schoolPrimary group-hover:text-white transition-colors">
                                    <UserPlus size={20} />
                                </div>
                                <div className="text-left">
                                    <span className="block font-bold text-gray-700 group-hover:text-schoolPrimary transition-colors">Add User</span>
                                    <span className="text-[10px] text-gray-500 uppercase tracking-wider">Student / Staff</span>
                                </div>
                            </div>
                            <ChevronRight size={18} className="text-gray-400 group-hover:text-schoolPrimary" />
                        </button>

                        <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-schoolSecondary hover:bg-yellow-50 group transition-all">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-yellow-50 text-schoolSecondary flex items-center justify-center group-hover:bg-schoolSecondary group-hover:text-white transition-colors">
                                    <FileText size={20} />
                                </div>
                                <div className="text-left">
                                    <span className="block font-bold text-gray-700 group-hover:text-schoolPrimary transition-colors">Publish Circular</span>
                                    <span className="text-[10px] text-gray-500 uppercase tracking-wider">School-wide</span>
                                </div>
                            </div>
                            <ChevronRight size={18} className="text-gray-400 group-hover:text-schoolSecondary" />
                        </button>

                        <button className="w-full flex items-center justify-between p-4 rounded-xl border border-gray-200 hover:border-gray-400 hover:bg-gray-50 group transition-all">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center group-hover:bg-gray-600 group-hover:text-white transition-colors">
                                    <Settings size={20} />
                                </div>
                                <div className="text-left">
                                    <span className="block font-bold text-gray-700 group-hover:text-gray-900 transition-colors">System Settings</span>
                                    <span className="text-[10px] text-gray-500 uppercase tracking-wider">Academic Year</span>
                                </div>
                            </div>
                            <ChevronRight size={18} className="text-gray-400 group-hover:text-gray-600" />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default AdminDashboard;