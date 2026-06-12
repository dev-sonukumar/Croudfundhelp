import React, { useState } from 'react';
import { TrendingUp, Users, Heart, Share2, Shield, Calendar, ArrowLeft, BarChart, Download } from 'lucide-react';
import { motion } from 'framer-motion';

const Analytics = ({ campaigns, donations, navigateTo }) => {
    const [reportInterval, setReportInterval] = useState('monthly');

    // Stats calculations
    const totalDonationsCount = donations.length;
    const totalDonationsAmount = donations.reduce((sum, d) => sum + parseFloat(d.amount), 0);
    const avgDonation = totalDonationsCount > 0 ? Math.round(totalDonationsAmount / totalDonationsCount) : 0;

    // Categories breakdown for Donut Chart
    const categories = ['Education', 'Disaster Relief', 'Animals', 'Community', 'Medical'];
    const categoryTotals = categories.map(cat => {
        const matchingCampaigns = campaigns.filter(c => c.category === cat);
        const raisedVal = matchingCampaigns.reduce((sum, c) => sum + c.raised, 0);
        return { name: cat, total: raisedVal };
    });

    const maxCategoryVal = Math.max(...categoryTotals.map(c => c.total), 1);
    
    // Top campaigns for Leaderboard
    const sortedCampaigns = [...campaigns]
        .sort((a, b) => b.raised - a.raised)
        .slice(0, 4);

    return (
        <div className="bg-slate-50 min-h-screen py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <div className="flex flex-col md:row justify-between items-start md:items-end gap-6 mb-10 pb-6 border-b border-slate-200">
                    <div>
                        <button
                            onClick={() => navigateTo('admin')}
                            className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 font-bold text-xs transition-colors mb-4 cursor-pointer"
                        >
                            <ArrowLeft size={16} /> Back to Admin Panel
                        </button>
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-none">Analytics Dashboard</h2>
                    </div>

                    <div className="flex items-center gap-3">
                        <select
                            value={reportInterval}
                            onChange={(e) => setReportInterval(e.target.value)}
                            className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold outline-none text-slate-700 focus:border-primary-500"
                        >
                            <option value="weekly">Weekly Reports</option>
                            <option value="monthly">Monthly Reports</option>
                            <option value="yearly">Yearly Reports</option>
                        </select>
                        <button
                            onClick={() => alert("Report generation simulated! CSV and PDF reports compiled.")}
                            className="bg-slate-900 hover:bg-slate-800 text-white font-bold p-2.5 rounded-xl text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                            <Download size={14} /> Export Report
                        </button>
                    </div>
                </div>

                {/* Key Metrics Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Gross Volume</p>
                            <h3 className="text-2xl font-black text-slate-900 mt-1">₹{totalDonationsAmount.toLocaleString()}</h3>
                            <span className="text-[10px] text-secondary-600 font-bold flex items-center gap-0.5 mt-1">
                                <TrendingUp size={12} /> +12.4% vs prev month
                            </span>
                        </div>
                        <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl text-slate-500">
                            <TrendingUp size={20} />
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Total Backers</p>
                            <h3 className="text-2xl font-black text-slate-900 mt-1">{totalDonationsCount}</h3>
                            <span className="text-[10px] text-slate-400 font-bold mt-1 block">Active recurring donors</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl text-slate-500">
                            <Users size={20} />
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Average Support</p>
                            <h3 className="text-2xl font-black text-slate-900 mt-1">₹{avgDonation.toLocaleString()}</h3>
                            <span className="text-[10px] text-slate-400 font-bold mt-1 block">Per donor transaction</span>
                        </div>
                        <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl text-slate-500">
                            <Heart size={20} />
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                        <div>
                            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Platform Trust Score</p>
                            <h3 className="text-2xl font-black text-slate-900 mt-1">99.8%</h3>
                            <span className="text-[10px] text-secondary-600 font-bold flex items-center gap-0.5 mt-1">
                                Secure SSL verification
                            </span>
                        </div>
                        <div className="bg-slate-50 border border-slate-100 p-3.5 rounded-2xl text-slate-500">
                            <Shield size={20} />
                        </div>
                    </div>
                </div>

                {/* SVG Charts Section */}
                <div className="grid lg:grid-cols-12 gap-8">
                    {/* SVG Line Chart: Monthly Donation Volumes */}
                    <div className="lg:col-span-8 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                        <div>
                            <h4 className="font-extrabold text-slate-900 text-base">Monthly Donation Volume (INR)</h4>
                            <p className="text-xs text-slate-400 font-semibold mt-0.5">Overview of contributions over the past 6 months.</p>
                        </div>

                        {/* Handcrafted Interactive SVG Line Chart */}
                        <div className="relative">
                            <svg viewBox="0 0 500 220" className="w-full h-auto">
                                <defs>
                                    <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.45" />
                                        <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0.0" />
                                    </linearGradient>
                                </defs>

                                {/* Y-axis gridlines */}
                                <line x1="40" y1="30" x2="480" y2="30" stroke="#f1f5f9" strokeWidth="1" />
                                <line x1="40" y1="75" x2="480" y2="75" stroke="#f1f5f9" strokeWidth="1" />
                                <line x1="40" y1="120" x2="480" y2="120" stroke="#f1f5f9" strokeWidth="1" />
                                <line x1="40" y1="165" x2="480" y2="165" stroke="#f1f5f9" strokeWidth="1" />

                                {/* Grid Y labels */}
                                <text x="10" y="34" className="fill-slate-400 font-bold text-[9px]">2.5M</text>
                                <text x="10" y="79" className="fill-slate-400 font-bold text-[9px]">1.5M</text>
                                <text x="10" y="124" className="fill-slate-400 font-bold text-[9px]">500K</text>
                                <text x="10" y="169" className="fill-slate-400 font-bold text-[9px]">0</text>

                                {/* X labels */}
                                <text x="50" y="195" className="fill-slate-500 font-bold text-[9px]">Jan</text>
                                <text x="130" y="195" className="fill-slate-500 font-bold text-[9px]">Feb</text>
                                <text x="210" y="195" className="fill-slate-500 font-bold text-[9px]">Mar</text>
                                <text x="290" y="195" className="fill-slate-500 font-bold text-[9px]">Apr</text>
                                <text x="370" y="195" className="fill-slate-500 font-bold text-[9px]">May</text>
                                <text x="450" y="195" className="fill-slate-500 font-bold text-[9px]">Jun</text>

                                {/* Filled gradient path */}
                                <path
                                    d="M 60,165 C 100,140 100,140 140,110 C 180,80 180,150 220,105 C 260,60 260,80 300,50 C 340,20 340,60 380,42 C 420,24 420,30 460,25 L 460,165 Z"
                                    fill="url(#chartGradient)"
                                />

                                {/* Smooth Spline curve */}
                                <path
                                    d="M 60,165 C 100,140 100,140 140,110 C 180,80 180,150 220,105 C 260,60 260,80 300,50 C 340,20 340,60 380,42 C 420,24 420,30 460,25"
                                    fill="none"
                                    stroke="#0ea5e9"
                                    strokeWidth="3.5"
                                    strokeLinecap="round"
                                />

                                {/* Interactive Point dots */}
                                <circle cx="60" cy="165" r="4.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" />
                                <circle cx="140" cy="110" r="4.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" />
                                <circle cx="220" cy="105" r="4.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" />
                                <circle cx="300" cy="50" r="4.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" />
                                <circle cx="380" cy="42" r="4.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" />
                                <circle cx="460" cy="25" r="4.5" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2.5" />
                            </svg>
                        </div>
                    </div>

                    {/* SVG Radial/Share Distribution */}
                    <div className="lg:col-span-4 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                        <div>
                            <h4 className="font-extrabold text-slate-900 text-base">Cause Allocation</h4>
                            <p className="text-xs text-slate-400 font-semibold mt-0.5">Distribution of platform capital by sector.</p>
                        </div>

                        {/* Custom visual progress list showing distributions */}
                        <div className="space-y-4 pt-4">
                            {categoryTotals.map((item, idx) => {
                                const percentage = Math.round((item.total / maxCategoryVal) * 100);
                                const colors = ['bg-primary-600', 'bg-emerald-500', 'bg-amber-500', 'bg-purple-500', 'bg-rose-500'];
                                return (
                                    <div key={idx} className="space-y-2">
                                        <div className="flex justify-between items-center text-xs font-bold">
                                            <span className="text-slate-700">{item.name}</span>
                                            <span className="text-slate-900">₹{item.total.toLocaleString()}</span>
                                        </div>
                                        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                            <div className={`h-full ${colors[idx % colors.length]} rounded-full`} style={{ width: `${percentage}%` }}></div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Bottom Row: Leaderboard */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-8 mt-8 space-y-6">
                    <div>
                        <h4 className="font-extrabold text-slate-900 text-base">Top Performing Fundraisers</h4>
                        <p className="text-xs text-slate-400 font-semibold mt-0.5">Active campaigns generating high community impact.</p>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {sortedCampaigns.map((c, index) => {
                            const pct = Math.min(Math.round((c.raised / c.goal) * 100), 100);
                            return (
                                <div key={c.id} className="bg-slate-50 border border-slate-200/60 p-5 rounded-2xl flex flex-col justify-between">
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Rank #{index + 1}</span>
                                            <span className="bg-slate-200/50 text-slate-800 text-[8px] font-black tracking-widest px-2 py-0.5 rounded uppercase">
                                                {c.category}
                                            </span>
                                        </div>
                                        <h5 className="font-extrabold text-slate-900 text-xs line-clamp-2 leading-snug">{c.title}</h5>
                                    </div>

                                    <div className="space-y-2 mt-4">
                                        <div className="flex justify-between text-[10px] font-extrabold text-slate-500">
                                            <span>₹{c.raised.toLocaleString()} raised</span>
                                            <span>{pct}%</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                                            <div className="h-full bg-primary-600 rounded-full" style={{ width: `${pct}%` }}></div>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Analytics;
