import React, { useState } from 'react';
import { Plus, Heart, Shield, TrendingUp, Users, FileText, CheckCircle2, AlertCircle, Share2, PlusCircle, User, Calendar, MessageSquare, Send } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const CATEGORIES = ['Education', 'Disaster Relief', 'Animals', 'Community', 'Medical'];

const MOCK_IMAGES = [
    { name: 'Education', url: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop' },
    { name: 'Disaster Relief', url: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?q=80&w=800&auto=format&fit=crop' },
    { name: 'Animals', url: 'https://images.unsplash.com/photo-1535083783855-76ae62517039?q=80&w=800&auto=format&fit=crop' },
    { name: 'Community', url: 'https://images.unsplash.com/photo-1591189863430-ab87e120f312?q=80&w=800&auto=format&fit=crop' },
    { name: 'Medical', url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=800&auto=format&fit=crop' }
];

const Dashboard = ({ currentUser, campaigns, donations, onCreateCampaign, onAddUpdate, navigateTo }) => {
    const [isCreateOpen, setIsCreateOpen] = useState(false);
    const [isUpdateOpen, setIsUpdateOpen] = useState(false);
    const [selectedCampaignId, setSelectedCampaignId] = useState(null);

    // Form fields for new campaign
    const [title, setTitle] = useState('');
    const [goal, setGoal] = useState('');
    const [category, setCategory] = useState('Education');
    const [story, setStory] = useState('');
    const [imageUrl, setImageUrl] = useState('');

    // Form fields for update feed
    const [updateTitle, setUpdateTitle] = useState('');
    const [updateContent, setUpdateContent] = useState('');

    // If user is not logged in
    if (!currentUser) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 bg-slate-50 text-center">
                <Heart size={48} className="text-primary-500 mb-4 animate-bounce" />
                <h2 className="text-2xl font-black text-slate-900 mb-2">Access Denied</h2>
                <p className="text-slate-500 text-sm max-w-sm font-medium mb-6">You need to sign in to access your personal dashboard.</p>
                <button
                    onClick={() => navigateTo('login')}
                    className="bg-primary-600 hover:bg-primary-700 text-white font-bold px-6 py-3 rounded-xl transition-all shadow-md cursor-pointer"
                >
                    Sign In Now
                </button>
            </div>
        );
    }

    const handleCreateSubmit = (e) => {
        e.preventDefault();
        if (!title || !goal || !story) return;

        // Choose image URL automatically based on category if empty
        const finalImage = imageUrl || MOCK_IMAGES.find(i => i.name === category)?.url || MOCK_IMAGES[0].url;

        const newCampaign = {
            title,
            category,
            goal: parseFloat(goal),
            raised: 0,
            daysLeft: 30,
            donors: 0,
            image: finalImage,
            story,
            status: 'pending', // Starts pending, needs admin approval!
            creatorId: currentUser.email,
            updates: [],
            comments: []
        };

        onCreateCampaign(newCampaign);

        // Reset
        setTitle('');
        setGoal('');
        setCategory('Education');
        setStory('');
        setImageUrl('');
        setIsCreateOpen(false);

        alert("Campaign submitted successfully! It has been placed in the Admin Queue for review.");
    };

    const handleUpdateSubmit = (e) => {
        e.preventDefault();
        if (!updateTitle || !updateContent || !selectedCampaignId) return;

        onAddUpdate(selectedCampaignId, {
            title: updateTitle,
            content: updateContent,
            date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
        });

        setUpdateTitle('');
        setUpdateContent('');
        setIsUpdateOpen(false);
        alert("Campaign update published successfully!");
    };

    // Filter campaigns based on user role
    const creatorCampaigns = campaigns.filter(c => c.creatorId === currentUser.email);
    const myDonations = donations.filter(d => d.donorEmail === currentUser.email);

    // Sum totals
    const totalDonated = myDonations.reduce((sum, d) => sum + parseFloat(d.amount), 0);
    const totalRaised = creatorCampaigns.reduce((sum, c) => sum + c.raised, 0);

    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Dashboard Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10 pb-8 border-b border-slate-200">
                    <div className="flex items-center gap-4">
                        <img
                            src={currentUser.avatar}
                            alt={currentUser.name}
                            className="w-16 h-16 rounded-full object-cover border-2 border-primary-500 shadow-md"
                        />
                        <div>
                            <div className="flex items-center gap-2">
                                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 leading-none">{currentUser.name}</h2>
                                <span className="bg-primary-50 text-primary-700 text-[10px] font-black tracking-widest uppercase px-2 py-0.5 rounded-full border border-primary-200">
                                    {currentUser.role}
                                </span>
                            </div>
                            <p className="text-slate-500 text-sm mt-1">{currentUser.email}</p>
                        </div>
                    </div>

                    {currentUser.role === 'creator' && (
                        <button
                            onClick={() => setIsCreateOpen(true)}
                            className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 px-6 rounded-2xl transition-all shadow-md hover:shadow-lg flex items-center gap-2 cursor-pointer active:scale-95 text-sm"
                        >
                            <Plus size={18} /> Launch a Campaign
                        </button>
                    )}
                </div>

                {/* Dashboard Creator Persona */}
                {currentUser.role === 'creator' && (
                    <div className="space-y-10">
                        {/* Stats Cards */}
                        <div className="grid sm:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Funds Raised</p>
                                    <p className="text-2xl font-black text-slate-900">₹{totalRaised.toLocaleString()}</p>
                                </div>
                                <div className="bg-secondary-50 p-3.5 rounded-2xl text-secondary-600">
                                    <TrendingUp size={24} />
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Campaigns Created</p>
                                    <p className="text-2xl font-black text-slate-900">{creatorCampaigns.length}</p>
                                </div>
                                <div className="bg-primary-50 p-3.5 rounded-2xl text-primary-600">
                                    <Heart size={24} />
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global Supporters</p>
                                    <p className="text-2xl font-black text-slate-900">
                                        {creatorCampaigns.reduce((sum, c) => sum + c.donors, 0)}
                                    </p>
                                </div>
                                <div className="bg-indigo-50 p-3.5 rounded-2xl text-indigo-600">
                                    <Users size={24} />
                                </div>
                            </div>
                        </div>

                        {/* Creator Campaigns List */}
                        <div>
                            <h3 className="text-xl font-bold text-slate-950 mb-6">Manage Your Fundraisers</h3>

                            {creatorCampaigns.length > 0 ? (
                                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                                    {creatorCampaigns.map(c => {
                                        const pct = Math.min(Math.round((c.raised / c.goal) * 100), 100);
                                        return (
                                            <div key={c.id} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm flex flex-col justify-between">
                                                <div>
                                                    <div className="relative h-44">
                                                        <img src={c.image} alt={c.title} className="w-full h-full object-cover" />
                                                        <span className={`absolute top-4 left-4 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm ${
                                                            c.status === 'active' 
                                                                ? 'bg-secondary-500 text-white' 
                                                                : 'bg-amber-500 text-white'
                                                        }`}>
                                                            {c.status}
                                                        </span>
                                                    </div>

                                                    <div className="p-6 space-y-4">
                                                        <h4 
                                                            onClick={() => navigateTo('campaign', { id: c.id })}
                                                            className="font-bold text-slate-900 leading-snug line-clamp-2 cursor-pointer hover:text-primary-600 transition-colors"
                                                        >
                                                            {c.title}
                                                        </h4>
                                                        
                                                        <div className="space-y-2">
                                                            <div className="flex justify-between text-xs font-bold text-slate-500">
                                                                <span>Raised: ₹{c.raised.toLocaleString()}</span>
                                                                <span>{pct}%</span>
                                                            </div>
                                                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                                                <div className="h-full bg-primary-600" style={{ width: `${pct}%` }}></div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="p-6 pt-0 border-t border-slate-50 flex gap-2">
                                                    <button
                                                        onClick={() => {
                                                            setSelectedCampaignId(c.id);
                                                            setIsUpdateOpen(true);
                                                        }}
                                                        className="flex-1 bg-slate-900 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 hover:bg-slate-800 transition-colors cursor-pointer"
                                                    >
                                                        <PlusCircle size={14} /> Add Update
                                                    </button>
                                                    <button
                                                        onClick={() => navigateTo('campaign', { id: c.id })}
                                                        className="flex-1 bg-slate-100 text-slate-700 font-bold py-2.5 rounded-xl text-xs text-center hover:bg-slate-200 transition-colors cursor-pointer"
                                                    >
                                                        Details
                                                    </button>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="bg-white p-12 text-center rounded-3xl border border-slate-100 max-w-lg mx-auto">
                                    <AlertCircle size={40} className="mx-auto text-slate-400 mb-4" />
                                    <h4 className="text-lg font-bold text-slate-800 mb-1">No campaigns found</h4>
                                    <p className="text-slate-500 text-sm font-medium mb-6">Launch your first crowdfunding campaign to support your cause.</p>
                                    <button
                                        onClick={() => setIsCreateOpen(true)}
                                        className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 px-6 rounded-xl text-xs cursor-pointer shadow-md"
                                    >
                                        Launch Campaign
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Dashboard Backer Persona */}
                {currentUser.role === 'backer' && (
                    <div className="space-y-10">
                        {/* Stats Cards */}
                        <div className="grid sm:grid-cols-3 gap-6">
                            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Total Donated</p>
                                    <p className="text-2xl font-black text-slate-900">₹{totalDonated.toLocaleString()}</p>
                                </div>
                                <div className="bg-secondary-50 p-3.5 rounded-2xl text-secondary-600">
                                    <TrendingUp size={24} />
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Causes Backed</p>
                                    <p className="text-2xl font-black text-slate-900">
                                        {new Set(myDonations.map(d => d.campaignId)).size}
                                    </p>
                                </div>
                                <div className="bg-primary-50 p-3.5 rounded-2xl text-primary-600">
                                    <Heart size={24} />
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center justify-between">
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tax Savings (80G)</p>
                                    <p className="text-2xl font-black text-slate-900">₹{Math.round(totalDonated * 0.5).toLocaleString()}</p>
                                </div>
                                <div className="bg-indigo-50 p-3.5 rounded-2xl text-indigo-600">
                                    <Shield size={24} />
                                </div>
                            </div>
                        </div>

                        {/* Backer Donation History */}
                        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm p-6 sm:p-8">
                            <h3 className="text-xl font-bold text-slate-900 mb-6 flex items-center gap-2">
                                <FileText className="text-slate-400" size={20} /> Donation History & Receipts
                            </h3>

                            {myDonations.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full text-left border-collapse">
                                        <thead>
                                            <tr className="border-b border-slate-100 text-slate-400 text-xs font-bold uppercase tracking-wider">
                                                <th className="pb-4">Campaign Details</th>
                                                <th className="pb-4">Transaction ID</th>
                                                <th className="pb-4">Date</th>
                                                <th className="pb-4">Amount</th>
                                                <th className="pb-4 text-right">Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody className="divide-y divide-slate-50 text-sm">
                                            {myDonations.map(donation => {
                                                const campaignObj = campaigns.find(c => c.id === donation.campaignId);
                                                return (
                                                    <tr key={donation.id} className="group">
                                                        <td className="py-4 pr-4">
                                                            <div className="font-bold text-slate-900 group-hover:text-primary-600 transition-colors cursor-pointer max-w-[250px] truncate"
                                                                 onClick={() => navigateTo('campaign', { id: donation.campaignId })}
                                                            >
                                                                {campaignObj?.title || 'Unknown Cause'}
                                                            </div>
                                                            <span className="text-xs font-medium text-slate-400 capitalize">{donation.paymentMethod} Payment</span>
                                                        </td>
                                                        <td className="py-4 font-mono text-xs text-slate-500">{donation.txnId}</td>
                                                        <td className="py-4 text-slate-500 font-medium">{donation.date}</td>
                                                        <td className="py-4 font-black text-slate-900">₹{parseFloat(donation.amount).toLocaleString()}</td>
                                                        <td className="py-4 text-right">
                                                            <button
                                                                onClick={() => navigateTo('payment', { 
                                                                    id: donation.campaignId,
                                                                    receiptOnly: true,
                                                                    receiptData: {
                                                                        txnId: donation.txnId,
                                                                        amount: donation.amount,
                                                                        date: donation.date,
                                                                        donorName: donation.donorName,
                                                                        donorEmail: donation.donorEmail,
                                                                        campaignTitle: campaignObj?.title || 'HopeFund Cause'
                                                                    }
                                                                })}
                                                                className="bg-slate-50 border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 font-bold px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer"
                                                            >
                                                                Receipt 80G
                                                            </button>
                                                        </td>
                                                    </tr>
                                                );
                                            })}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <Heart size={36} className="text-slate-300 mx-auto mb-3" />
                                    <p className="text-slate-500 font-medium text-sm">You haven't made any donations yet. Help a cause on the Home Page!</p>
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Dashboard Admin Persona (Wait, Admins go to AdminPanel page, but just in case) */}
                {currentUser.role === 'admin' && (
                    <div className="bg-white p-12 text-center rounded-3xl border border-slate-100 max-w-lg mx-auto">
                        <Shield size={40} className="mx-auto text-amber-500 mb-4" />
                        <h4 className="text-lg font-bold text-slate-800 mb-2">Platform Administration Portal</h4>
                        <p className="text-slate-500 text-sm font-medium mb-6">You are signed in as an Admin. Use the navigation to visit the Moderator Panel or Analytics Dashboard.</p>
                        <div className="flex gap-4 justify-center">
                            <button
                                onClick={() => navigateTo('admin')}
                                className="bg-slate-950 text-white font-bold py-3 px-5 rounded-xl text-xs cursor-pointer hover:bg-slate-800 transition-colors"
                            >
                                Admin Panel
                            </button>
                            <button
                                onClick={() => navigateTo('analytics')}
                                className="bg-primary-600 text-white font-bold py-3 px-5 rounded-xl text-xs cursor-pointer hover:bg-primary-700 transition-colors"
                            >
                                Analytics
                            </button>
                        </div>
                    </div>
                )}
            </div>

            {/* Modal: Create Campaign */}
            <AnimatePresence>
                {isCreateOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsCreateOpen(false)}
                            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 15 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 15 }}
                            className="relative bg-white rounded-3xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8 flex flex-col justify-between"
                        >
                            <div>
                                <h3 className="text-xl sm:text-2xl font-black text-slate-900 mb-2">Create a New Campaign</h3>
                                <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider mb-6">Subject to approval by platform moderators</p>

                                <form onSubmit={handleCreateSubmit} className="space-y-4">
                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-700 mb-1.5">Campaign Title *</label>
                                            <input
                                                required
                                                type="text"
                                                placeholder="e.g., Support Medical Bills for Ajay"
                                                value={title}
                                                onChange={(e) => setTitle(e.target.value)}
                                                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-600"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-700 mb-1.5">Target Goal Amount (INR) *</label>
                                            <input
                                                required
                                                type="number"
                                                placeholder="e.g., 500000"
                                                value={goal}
                                                onChange={(e) => setGoal(e.target.value)}
                                                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-600"
                                            />
                                        </div>
                                    </div>

                                    <div className="grid sm:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-bold text-slate-700 mb-1.5">Category *</label>
                                            <select
                                                value={category}
                                                onChange={(e) => setCategory(e.target.value)}
                                                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-600 bg-white"
                                            >
                                                {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-bold text-slate-700 mb-1.5">Campaign Cover Image URL (Optional)</label>
                                            <input
                                                type="url"
                                                placeholder="Leave blank for auto-placeholder"
                                                value={imageUrl}
                                                onChange={(e) => setImageUrl(e.target.value)}
                                                className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-600"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-xs font-bold text-slate-700 mb-1.5">Story / Description *</label>
                                        <textarea
                                            required
                                            rows={5}
                                            placeholder="Explain why you are raising funds, what the funds will be used for, and the background details..."
                                            value={story}
                                            onChange={(e) => setStory(e.target.value)}
                                            className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-600 resize-none"
                                        />
                                    </div>

                                    <div className="flex gap-3 pt-4 border-t border-slate-100">
                                        <button
                                            type="button"
                                            onClick={() => setIsCreateOpen(false)}
                                            className="flex-1 py-3.5 border border-slate-200 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-50 cursor-pointer"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="flex-1 py-3.5 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-xl text-xs shadow-md cursor-pointer"
                                        >
                                            Submit for Verification
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>

            {/* Modal: Add Update Feed */}
            <AnimatePresence>
                {isUpdateOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsUpdateOpen(false)}
                            className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95, y: 15 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 15 }}
                            className="relative bg-white rounded-3xl w-full max-w-lg shadow-2xl p-6 sm:p-8"
                        >
                            <h3 className="text-xl font-black text-slate-900 mb-1">Publish Campaign Update</h3>
                            <p className="text-slate-500 text-xs font-semibold mb-6">Notify your supporters of progress or funds utilization.</p>

                            <form onSubmit={handleUpdateSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Update Title *</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g., Surgery Successful! / Purchasing materials"
                                        value={updateTitle}
                                        onChange={(e) => setUpdateTitle(e.target.value)}
                                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-600"
                                    />
                                </div>

                                <div>
                                    <label className="block text-xs font-bold text-slate-700 mb-1.5">Details *</label>
                                    <textarea
                                        required
                                        rows={4}
                                        placeholder="Explain the detailed updates..."
                                        value={updateContent}
                                        onChange={(e) => setUpdateContent(e.target.value)}
                                        className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-600 resize-none"
                                    />
                                </div>

                                <div className="flex gap-3 pt-4 border-t border-slate-100">
                                    <button
                                        type="button"
                                        onClick={() => setIsUpdateOpen(false)}
                                        className="flex-1 py-3.5 border border-slate-200 text-slate-700 font-bold rounded-xl text-xs hover:bg-slate-50 cursor-pointer"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        className="flex-1 py-3.5 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-xl text-xs shadow-md cursor-pointer"
                                    >
                                        Publish Update
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Dashboard;
