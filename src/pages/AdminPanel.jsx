import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, XCircle, Heart, Users, TrendingUp, Filter, AlertCircle, Eye, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminPanel = ({ campaigns, users, donations, onApproveCampaign, onRejectCampaign, onToggleFeatureCampaign, navigateTo }) => {
    const [filterCategory, setFilterCategory] = useState('all');

    // Filter campaigns based on approval status
    const pendingCampaigns = campaigns.filter(c => c.status === 'pending');
    const activeCampaigns = campaigns.filter(c => c.status === 'active');

    // Totals calculations
    const totalRaisedVal = donations.reduce((sum, d) => sum + parseFloat(d.amount), 0);

    return (
        <div className="bg-slate-50 min-h-screen py-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Admin Header */}
                <div className="flex flex-col md:row justify-between items-start md:items-end gap-6 mb-10 pb-6 border-b border-slate-200">
                    <div>
                        <div className="flex items-center gap-2 text-primary-600 font-extrabold text-xs uppercase tracking-widest">
                            <ShieldAlert size={16} /> Admin Portal
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">Platform Moderation</h2>
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={() => navigateTo('analytics')}
                            className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors cursor-pointer"
                        >
                            View Analytics
                        </button>
                    </div>
                </div>

                {/* Dashboard Stats Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                        <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Pending Verification</p>
                        <div className="flex items-baseline justify-between">
                            <h3 className="text-2xl font-black text-amber-500">{pendingCampaigns.length}</h3>
                            <span className="text-xs text-slate-400 font-medium">Needs review</span>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                        <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Active Campaigns</p>
                        <div className="flex items-baseline justify-between">
                            <h3 className="text-2xl font-black text-slate-900">{activeCampaigns.length}</h3>
                            <span className="text-xs text-slate-400 font-medium">Live discovery</span>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                        <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Global Donations</p>
                        <div className="flex items-baseline justify-between">
                            <h3 className="text-2xl font-black text-slate-900">₹{totalRaisedVal.toLocaleString()}</h3>
                            <span className="text-xs text-slate-400 font-medium">Processed</span>
                        </div>
                    </div>

                    <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-2">
                        <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Platform Fees</p>
                        <div className="flex items-baseline justify-between">
                            <h3 className="text-2xl font-black text-secondary-600">0%</h3>
                            <span className="text-xs text-secondary-500 font-bold">NGO Friendly</span>
                        </div>
                    </div>
                </div>

                {/* Moderation Queue Section */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-8 space-y-6">
                    <div className="border-b border-slate-100 pb-4">
                        <h3 className="text-lg font-black text-slate-900">Campaign Approvals Queue</h3>
                        <p className="text-xs text-slate-500 font-semibold mt-1">Review NGO documentation, stories, and goals before publishing them to the public list.</p>
                    </div>

                    {pendingCampaigns.length > 0 ? (
                        <div className="divide-y divide-slate-100">
                            {pendingCampaigns.map(campaign => (
                                <div key={campaign.id} className="py-6 flex flex-col md:flex-row justify-between gap-6 first:pt-0 last:pb-0">
                                    <div className="flex flex-col sm:flex-row gap-5 flex-1">
                                        <img
                                            src={campaign.image}
                                            alt={campaign.title}
                                            className="w-full sm:w-36 h-24 rounded-2xl object-cover border border-slate-100"
                                        />
                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <span className="bg-slate-100 text-slate-700 text-[9px] font-black uppercase px-2 py-0.5 rounded">
                                                    {campaign.category}
                                                </span>
                                                <span className="text-[10px] font-bold text-slate-400">Created by {campaign.creatorId}</span>
                                            </div>
                                            <h4 className="font-extrabold text-slate-900 text-sm leading-snug">{campaign.title}</h4>
                                            <p className="text-xs text-slate-500 font-medium line-clamp-2 max-w-2xl">{campaign.story}</p>
                                        </div>
                                    </div>

                                    {/* Action Buttons */}
                                    <div className="flex flex-row md:flex-col justify-end items-center gap-3 shrink-0">
                                        <div className="text-right hidden md:block">
                                            <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest">Goal Requested</p>
                                            <p className="font-black text-slate-950 text-base">₹{campaign.goal.toLocaleString()}</p>
                                        </div>
                                        <div className="flex gap-2 w-full">
                                            <button
                                                onClick={() => onApproveCampaign(campaign.id)}
                                                className="bg-secondary-500 hover:bg-secondary-600 text-white font-bold p-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer w-full md:w-auto"
                                            >
                                                <CheckCircle2 size={15} /> Approve
                                            </button>
                                            <button
                                                onClick={() => onRejectCampaign(campaign.id)}
                                                className="bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 font-bold p-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer w-full md:w-auto"
                                            >
                                                <XCircle size={15} /> Reject
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-10">
                            <CheckCircle2 size={40} className="text-secondary-500 mx-auto mb-3" />
                            <h4 className="font-bold text-slate-800 text-sm">All Clear!</h4>
                            <p className="text-slate-500 text-xs font-semibold mt-1">There are no pending campaigns in the verification queue.</p>
                        </div>
                    )}
                </div>

                {/* Active campaigns list */}
                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-8 mt-8 space-y-6">
                    <div className="border-b border-slate-100 pb-4">
                        <h3 className="text-lg font-black text-slate-900">Manage Live Campaigns</h3>
                        <p className="text-xs text-slate-500 font-semibold mt-1">Configure featured items or request updates.</p>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-wider">
                                    <th className="pb-3">Campaign Title</th>
                                    <th className="pb-3">Creator</th>
                                    <th className="pb-3">Raised / Goal</th>
                                    <th className="pb-3">Feature Toggle</th>
                                    <th className="pb-3 text-right">Preview</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-50 text-xs font-semibold text-slate-600">
                                {activeCampaigns.map(c => (
                                    <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                                        <td className="py-4 font-bold text-slate-900 max-w-[200px] truncate">{c.title}</td>
                                        <td className="py-4 text-slate-500">{c.creatorId}</td>
                                        <td className="py-4 text-slate-800">
                                            ₹{c.raised.toLocaleString()} / <span className="text-slate-400">₹{c.goal.toLocaleString()}</span>
                                        </td>
                                        <td className="py-4">
                                            <button
                                                onClick={() => onToggleFeatureCampaign(c.id)}
                                                className={`px-3 py-1.5 rounded-lg border text-[10px] font-black uppercase flex items-center gap-1 transition-all cursor-pointer ${
                                                    c.isFeatured 
                                                        ? 'bg-amber-50 border-amber-200 text-amber-700 shadow-sm' 
                                                        : 'bg-white border-slate-200 text-slate-400 hover:border-slate-350'
                                                }`}
                                            >
                                                <Star size={11} fill={c.isFeatured ? "currentColor" : "none"} /> {c.isFeatured ? 'Featured' : 'Standard'}
                                            </button>
                                        </td>
                                        <td className="py-4 text-right">
                                            <button
                                                onClick={() => navigateTo('campaign', { id: c.id })}
                                                className="bg-slate-50 border border-slate-200 text-slate-600 font-bold px-2 py-1.5 rounded-lg text-[10px] hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                                            >
                                                View Cause
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
