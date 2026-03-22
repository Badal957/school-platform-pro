// frontend/src/pages/parent/Dashboard.jsx
import DashboardLayout from '../../layouts/DashboardLayout';

const ParentDashboard = () => {
    // Realistic dummy data for the UI
    const parentName = "Mr. Rajesh Sharma";
    const childName = "Aarav Sharma";
    const childClass = "Class 10 - A";
    
    return (
        <DashboardLayout role="PARENT" userName={parentName}>
            
            {/* Welcome Banner & Child Selector */}
            <div className="bg-white p-6 rounded-lg shadow-sm border-l-4 border-schoolSecondary mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-schoolPrimary mb-1">Welcome, {parentName}</h2>
                    <p className="text-schoolText text-sm">Parent of: <span className="font-bold">{childName}</span> ({childClass})</p>
                </div>
                {/* Useful if a parent has multiple children in the same school */}
                <div className="bg-gray-50 border border-gray-200 px-4 py-2 rounded-md flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-500">Viewing Profile:</span>
                    <select className="bg-transparent font-bold text-schoolPrimary focus:outline-none cursor-pointer">
                        <option>Aarav Sharma (10-A)</option>
                        <option>Diya Sharma (6-B)</option>
                    </select>
                </div>
            </div>

            {/* Critical Alerts / Notices */}
            <div className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg mb-8 flex justify-between items-center shadow-sm">
                <div className="flex items-center gap-3">
                    <span className="text-xl">⚠️</span>
                    <div>
                        <p className="font-bold text-sm">Fee Reminder: Term 1 Fees Overdue</p>
                        <p className="text-xs mt-1">Please clear the pending dues of ₹12,500 by 5th April to avoid late fines.</p>
                    </div>
                </div>
                <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded shadow text-sm transition">
                    Pay Now
                </button>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Attendance Card */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Attendance</p>
                        <span className="text-green-600 bg-green-50 px-2 py-1 rounded text-xs font-bold">Good</span>
                    </div>
                    <div className="flex items-end gap-2">
                        <span className="text-3xl font-bold text-schoolPrimary">88%</span>
                        <span className="text-sm text-gray-500 mb-1">present this term</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-3">Last absent: 12th Feb 2026</p>
                </div>

                {/* Academic Performance Card */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Recent Exam</p>
                        <span className="text-blue-600 bg-blue-50 px-2 py-1 rounded text-xs font-bold">Term 1</span>
                    </div>
                    <p className="text-xl font-bold text-schoolPrimary mb-1">84.5% Aggregate</p>
                    <p className="text-sm text-green-600 font-medium">+2.5% from previous term</p>
                    <button className="text-schoolSecondary text-sm font-bold mt-3 hover:underline">
                        View Report Card &rarr;
                    </button>
                </div>

                {/* Teacher Communication Card */}
                <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                    <div className="flex justify-between items-center mb-4">
                        <p className="text-sm font-bold text-gray-500 uppercase tracking-wider">Messages</p>
                        <span className="bg-schoolSecondary text-white px-2 py-1 rounded text-xs font-bold">1 New</span>
                    </div>
                    <p className="font-bold text-schoolPrimary text-sm">From: Mrs. Priya Desai</p>
                    <p className="text-sm text-gray-600 mt-1 line-clamp-2">Aarav is doing exceptionally well in Mathematics, but needs slightly more focus on his physics practicals.</p>
                    <button className="text-schoolSecondary text-sm font-bold mt-3 hover:underline">
                        Reply to Teacher &rarr;
                    </button>
                </div>
            </div>

            {/* Detailed Fee Breakdown (Very important for Indian Parents) */}
            <div className="bg-white rounded-lg shadow-sm p-6 border border-gray-100">
                <div className="flex justify-between items-center border-b pb-4 mb-4">
                    <h3 className="text-lg font-bold text-schoolPrimary">Fee Breakdown (Term 1)</h3>
                    <button className="text-sm border border-gray-300 px-3 py-1 rounded hover:bg-gray-50 font-medium">
                        Download Invoice PDF
                    </button>
                </div>
                
                <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Tuition Fee</span>
                        <span className="font-medium">₹ 8,500</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Transport Fee (Route 4)</span>
                        <span className="font-medium">₹ 2,500</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Computer/Lab Fee</span>
                        <span className="font-medium">₹ 1,500</span>
                    </div>
                    <div className="flex justify-between text-sm border-t pt-3 font-bold text-lg text-schoolPrimary">
                        <span>Total Due</span>
                        <span>₹ 12,500</span>
                    </div>
                </div>

                <div className="bg-gray-50 p-4 rounded-md flex justify-between items-center">
                    <div>
                        <p className="text-sm font-bold text-gray-700">Secure Payment via Razorpay / UPI</p>
                        <p className="text-xs text-gray-500">No additional convenience fee for UPI transactions.</p>
                    </div>
                    <button className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-6 rounded shadow transition">
                        Pay ₹ 12,500
                    </button>
                </div>
            </div>

        </DashboardLayout>
    );
};

export default ParentDashboard;