import React, { useState } from 'react';
import { ArrowLeft, Shield, Heart, Info } from 'lucide-react';
import { motion } from 'framer-motion';

const PRESET_AMOUNTS = ['500', '1000', '2000', '5000', '10000'];

const DonationPage = ({ campaignId, campaigns, currentUser, navigateTo }) => {
    const campaignObj = campaigns.find(c => c.id === parseInt(campaignId) || c.id === campaignId);

    const [amount, setAmount] = useState('1000');
    const [name, setName] = useState(currentUser?.name || '');
    const [email, setEmail] = useState(currentUser?.email || '');
    const [isAnonymous, setIsAnonymous] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');

    if (!campaignObj) {
        return (
            <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 bg-slate-50 text-center">
                <h2 className="text-2xl font-black text-slate-900 mb-2">Campaign Not Found</h2>
                <button
                    onClick={() => navigateTo('home')}
                    className="bg-slate-900 text-white font-bold px-6 py-3 rounded-xl transition-all cursor-pointer"
                >
                    Back to Home
                </button>
            </div>
        );
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        const numericAmount = parseFloat(amount);
        if (isNaN(numericAmount) || numericAmount <= 0) {
            setError('Please enter a valid donation amount');
            return;
        }

        if (!isAnonymous && !name) {
            setError('Please enter your name or choose to donate anonymously');
            return;
        }

        if (!email) {
            setError('Please enter your email to receive the tax receipt');
            return;
        }

        // Navigate to payment page with details
        navigateTo('payment', {
            id: campaignObj.id,
            amount: numericAmount,
            donorName: isAnonymous ? 'Anonymous' : name,
            donorEmail: email,
            message: message
        });
    };

    return (
        <div className="bg-slate-50 min-h-screen py-12">
            <div className="max-w-3xl mx-auto px-4 sm:px-6">
                <button
                    onClick={() => navigateTo('campaign', { id: campaignObj.id })}
                    className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 font-bold text-xs transition-colors mb-6 cursor-pointer"
                >
                    <ArrowLeft size={16} /> Back to details
                </button>

                <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                    {/* Header */}
                    <div className="bg-slate-950 text-white p-8">
                        <div className="flex items-center gap-3">
                            <div className="bg-primary-600 p-2 rounded-xl text-white">
                                <Heart size={20} fill="currentColor" />
                            </div>
                            <div>
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1.5">You are supporting</p>
                                <h2 className="text-lg font-black leading-snug truncate max-w-[450px]">{campaignObj.title}</h2>
                            </div>
                        </div>
                    </div>

                    <div className="p-8">
                        {error && (
                            <div className="bg-red-50 border border-red-100 text-red-600 text-xs font-bold p-4 rounded-xl mb-6">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Amount selector */}
                            <div>
                                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">Donation Amount (INR) *</label>
                                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-3">
                                    {PRESET_AMOUNTS.map((val) => (
                                        <button
                                            key={val}
                                            type="button"
                                            onClick={() => setAmount(val)}
                                            className={`py-3.5 rounded-xl font-black text-sm border-2 transition-all cursor-pointer ${
                                                amount === val
                                                    ? 'border-primary-600 bg-primary-50 text-primary-600 shadow-sm'
                                                    : 'border-slate-100 text-slate-600 hover:border-slate-200'
                                            }`}
                                        >
                                            ₹{val}
                                        </button>
                                    ))}
                                    <div className="relative col-span-3 sm:col-span-2">
                                        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold text-sm">₹</span>
                                        <input
                                            type="number"
                                            placeholder="Custom"
                                            value={PRESET_AMOUNTS.includes(amount) ? '' : amount}
                                            onChange={(e) => setAmount(e.target.value)}
                                            className="w-full pl-8 pr-4 py-3 bg-white rounded-xl border-2 border-slate-100 font-bold text-sm focus:border-primary-600 outline-none"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Donor Details */}
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Donor Name *</label>
                                    <input
                                        type="text"
                                        disabled={isAnonymous}
                                        placeholder="Full name"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-600 disabled:bg-slate-50 disabled:text-slate-400 font-medium"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Email Address *</label>
                                    <input
                                        required
                                        type="email"
                                        placeholder="For sending tax receipt"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-600 font-medium"
                                    />
                                </div>
                            </div>

                            {/* Anonymous Option */}
                            <div className="flex items-center gap-2">
                                <input
                                    type="checkbox"
                                    id="anonymous"
                                    checked={isAnonymous}
                                    onChange={(e) => {
                                        setIsAnonymous(e.target.checked);
                                        if (e.target.checked) setError('');
                                    }}
                                    className="w-4 h-4 rounded border-slate-350 text-primary-600 focus:ring-primary-500 cursor-pointer"
                                />
                                <label htmlFor="anonymous" className="text-xs font-bold text-slate-600 select-none cursor-pointer">
                                    Make my donation anonymous to the public
                                </label>
                            </div>

                            {/* Message of support */}
                            <div>
                                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Message of Support (Optional)</label>
                                <textarea
                                    rows={4}
                                    placeholder="Write a warm note of encouragement to the organizers..."
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    className="w-full p-4 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-600 resize-none font-medium"
                                />
                            </div>

                            <div className="bg-primary-50/50 border border-primary-100 p-4 rounded-2xl flex gap-3 text-xs text-primary-800 font-medium">
                                <Info size={18} className="shrink-0 text-primary-600" />
                                <p className="leading-relaxed">
                                    Donations made to registered NGOs on HopeFund are eligible for tax deduction benefits under section 80G. An invoice receipt will be instantly generated.
                                </p>
                            </div>

                            <button
                                type="submit"
                                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-black py-4 rounded-2xl transition-all shadow-lg shadow-primary-500/10 text-base cursor-pointer hover:-translate-y-0.5 active:scale-95 text-center flex items-center justify-center gap-2"
                            >
                                Proceed to Payment <Shield size={18} />
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DonationPage;
