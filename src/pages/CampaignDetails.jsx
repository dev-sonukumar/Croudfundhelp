import React, { useState } from 'react';
import { Clock, Users, ArrowLeft, Heart, MessageSquare, Award, AlertCircle, Send, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

const CampaignDetails = ({ campaignId, campaigns, donations, onAddComment, navigateTo }) => {
    const [activeTab, setActiveTab] = useState('story'); // story, updates, donors, comments
    const [newComment, setNewComment] = useState('');
    const [commentAuthor, setCommentAuthor] = useState('');

    const campaignObj = campaigns.find(c => c.id === parseInt(campaignId) || c.id === campaignId);

    if (!campaignObj) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 bg-slate-50 text-center">
                <AlertCircle size={48} className="text-red-500 mb-4" />
                <h2 className="text-2xl font-black text-slate-900 mb-2">Campaign Not Found</h2>
                <p className="text-slate-500 text-sm max-w-sm font-medium mb-6">The campaign link is invalid or the item was removed.</p>
                <button
                    onClick={() => navigateTo('home')}
                    className="bg-slate-900 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md cursor-pointer"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    const percentage = Math.min(Math.round((campaignObj.raised / campaignObj.goal) * 100), 100);

    // Get donations for this specific campaign
    const campaignDonations = donations.filter(d => d.campaignId === campaignObj.id);

    const handleCommentSubmit = (e) => {
        e.preventDefault();
        if (!newComment) return;

        const authorName = commentAuthor.trim() || 'Anonymous Supporter';
        onAddComment(campaignObj.id, {
            author: authorName,
            text: newComment,
            date: 'Just now'
        });

        setNewComment('');
        setCommentAuthor('');
    };

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            {/* Header / Banner */}
            <div className="bg-white border-b border-slate-100 py-6">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <button
                        onClick={() => navigateTo('home')}
                        className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 font-bold text-xs transition-colors mb-6 cursor-pointer"
                    >
                        <ArrowLeft size={16} /> Back to discover
                    </button>
                    <div className="flex flex-col md:row justify-between gap-4">
                        <div>
                            <span className="bg-primary-50 text-primary-700 text-xs font-black tracking-wide uppercase px-3.5 py-1.5 rounded-full border border-primary-100">
                                {campaignObj.category}
                            </span>
                            <h1 className="text-2xl sm:text-3xl font-black text-slate-950 mt-4 leading-snug">
                                {campaignObj.title}
                            </h1>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Container */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10">
                <div className="grid lg:grid-cols-12 gap-10">
                    {/* Left Column: Image, Tabs & Info */}
                    <div className="lg:col-span-8 space-y-8">
                        {/* Media Cover */}
                        <div className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm">
                            <img
                                src={campaignObj.image}
                                alt={campaignObj.title}
                                className="w-full h-auto object-cover aspect-[16/9]"
                            />
                        </div>

                        {/* Tabs Panel */}
                        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                            {/* Tab Headers */}
                            <div className="flex border-b border-slate-100 overflow-x-auto scrollbar-none">
                                {[
                                    { id: 'story', label: 'Story' },
                                    { id: 'updates', label: `Updates (${campaignObj.updates?.length || 0})` },
                                    { id: 'donors', label: `Donors (${campaignDonations.length})` },
                                    { id: 'comments', label: `Comments (${campaignObj.comments?.length || 0})` }
                                ].map(t => (
                                    <button
                                        key={t.id}
                                        onClick={() => setActiveTab(t.id)}
                                        className={`flex-1 py-4.5 px-6 font-bold text-sm text-center border-b-2 whitespace-nowrap cursor-pointer transition-all ${
                                            activeTab === t.id
                                                ? 'border-primary-600 text-primary-600 bg-primary-50/10'
                                                : 'border-transparent text-slate-500 hover:text-slate-800'
                                        }`}
                                    >
                                        {t.label}
                                    </button>
                                ))}
                            </div>

                            {/* Tab Content Panels */}
                            <div className="p-8">
                                {/* Story Tab */}
                                {activeTab === 'story' && (
                                    <div className="space-y-6">
                                        <h3 className="text-xl font-extrabold text-slate-950">About this Fundraiser</h3>
                                        <p className="text-slate-600 font-medium leading-relaxed whitespace-pre-line text-base">
                                            {campaignObj.story || `This campaign is organized to gather crucial support. Every single rupee goes directly toward providing help. We thank you in advance for your kind support. Please share this campaign page within your networks.`}
                                        </p>
                                        
                                        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100/60 flex items-start gap-4">
                                            <Award className="text-primary-600 mt-1 shrink-0 animate-pulse" size={24} />
                                            <div>
                                                <h4 className="font-bold text-slate-900 text-sm">HopeFund Verified Platform Guarantee</h4>
                                                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                                                    HopeFund reviews and verifies registrations, NGO credentials, and hospital bills. Your donations are covered by our trust shield.
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Updates Tab */}
                                {activeTab === 'updates' && (
                                    <div className="space-y-6">
                                        <h3 className="text-xl font-extrabold text-slate-950 mb-4">Milestone Updates</h3>
                                        {campaignObj.updates && campaignObj.updates.length > 0 ? (
                                            <div className="relative border-l-2 border-slate-200 pl-6 ml-2 space-y-8">
                                                {campaignObj.updates.map((update, index) => (
                                                    <div key={index} className="relative">
                                                        {/* Dot */}
                                                        <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-primary-600 border-4 border-white shadow-sm"></div>
                                                        <div className="text-slate-500 text-xs font-bold mb-1">{update.date}</div>
                                                        <h4 className="font-black text-slate-900 text-base">{update.title}</h4>
                                                        <p className="text-slate-600 text-sm font-medium mt-2 leading-relaxed">{update.content}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8">
                                                <Clock size={36} className="text-slate-300 mx-auto mb-3" />
                                                <p className="text-slate-500 font-medium text-sm">No updates posted by the organizer yet.</p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Donors Tab */}
                                {activeTab === 'donors' && (
                                    <div className="space-y-6">
                                        <h3 className="text-xl font-extrabold text-slate-950">Recent Supporters</h3>
                                        {campaignDonations.length > 0 ? (
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                {campaignDonations.map((d, index) => (
                                                    <div key={index} className="bg-slate-50 border border-slate-100 p-4 rounded-2xl flex items-center gap-3.5">
                                                        <div className="w-10 h-10 bg-primary-100 text-primary-700 rounded-full flex items-center justify-center font-bold text-sm uppercase">
                                                            {(d.donorName || 'A')[0]}
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-slate-900 text-sm">{d.donorName || 'Anonymous Supporter'}</div>
                                                            <div className="flex gap-2 items-center text-xs text-slate-400 font-semibold mt-0.5">
                                                                <span className="text-primary-600 font-bold">₹{parseFloat(d.amount).toLocaleString()}</span>
                                                                <span>•</span>
                                                                <span>{d.date}</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8">
                                                <Users size={36} className="text-slate-300 mx-auto mb-3" />
                                                <p className="text-slate-500 font-medium text-sm">Be the first to donate and support this cause!</p>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* Comments Tab */}
                                {activeTab === 'comments' && (
                                    <div className="space-y-6">
                                        <h3 className="text-xl font-extrabold text-slate-950">Messages of Support</h3>

                                        {/* Leave a Comment form */}
                                        <form onSubmit={handleCommentSubmit} className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-3">
                                            <div className="grid sm:grid-cols-2 gap-3">
                                                <input
                                                    type="text"
                                                    placeholder="Your name (optional)"
                                                    value={commentAuthor}
                                                    onChange={(e) => setCommentAuthor(e.target.value)}
                                                    className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-primary-500"
                                                />
                                            </div>
                                            <div className="relative">
                                                <textarea
                                                    required
                                                    rows={3}
                                                    placeholder="Write a message of encouragement..."
                                                    value={newComment}
                                                    onChange={(e) => setNewComment(e.target.value)}
                                                    className="w-full p-4 bg-white border border-slate-200 rounded-xl text-xs font-semibold outline-none focus:border-primary-500 resize-none pr-12"
                                                />
                                                <button
                                                    type="submit"
                                                    className="absolute right-3.5 bottom-3.5 bg-primary-600 hover:bg-primary-700 text-white p-2 rounded-xl transition-all cursor-pointer"
                                                >
                                                    <Send size={16} />
                                                </button>
                                            </div>
                                        </form>

                                        {/* Comment Feed */}
                                        {campaignObj.comments && campaignObj.comments.length > 0 ? (
                                            <div className="space-y-4">
                                                {campaignObj.comments.map((comment, index) => (
                                                    <div key={index} className="border-b border-slate-100 pb-4 last:border-b-0">
                                                        <div className="flex justify-between items-center mb-1">
                                                            <h4 className="font-bold text-slate-900 text-sm">{comment.author}</h4>
                                                            <span className="text-[10px] font-semibold text-slate-400">{comment.date}</span>
                                                        </div>
                                                        <p className="text-slate-600 text-xs font-medium leading-relaxed">{comment.text}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-8">
                                                <MessageSquare size={36} className="text-slate-300 mx-auto mb-3" />
                                                <p className="text-slate-500 font-medium text-sm">No comments yet. Write a message of encouragement!</p>
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Donation Card */}
                    <div className="lg:col-span-4">
                        <div className="sticky top-24 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                            <div>
                                <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-1">Total Raised</p>
                                <div className="flex items-baseline gap-2">
                                    <span className="text-3xl font-black text-slate-950">₹{campaignObj.raised.toLocaleString()}</span>
                                    <span className="text-xs font-bold text-slate-500">of ₹{campaignObj.goal.toLocaleString()}</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-primary-600 to-indigo-600 rounded-full"
                                        style={{ width: `${percentage}%` }}
                                    ></div>
                                </div>
                                <div className="flex justify-between items-center text-xs font-bold">
                                    <span className="text-primary-600">{percentage}% Raised</span>
                                    <span className="text-slate-500">{campaignObj.donors} supporters</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4 py-4 border-y border-slate-100 text-center">
                                <div>
                                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1">
                                        <Clock size={12} /> Days Left
                                    </p>
                                    <p className="text-lg font-black text-slate-950 mt-1">{campaignObj.daysLeft}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center justify-center gap-1">
                                        <Heart size={12} fill="currentColor" className="text-primary-500" /> Supporters
                                    </p>
                                    <p className="text-lg font-black text-slate-950 mt-1">{campaignObj.donors}</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <button
                                    onClick={() => navigateTo('donate', { id: campaignObj.id })}
                                    className="w-full bg-primary-600 hover:bg-primary-700 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-primary-500/10 hover:shadow-xl active:scale-95 flex items-center justify-center gap-2 cursor-pointer text-base"
                                >
                                    Donate Now <Heart size={18} fill="currentColor" />
                                </button>
                                <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                                    100% Secure Payments
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CampaignDetails;
