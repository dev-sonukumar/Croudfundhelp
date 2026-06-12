import React, { useState } from 'react';
import { Search, Heart, Sparkles, ChevronRight, Users, ShieldAlert, Award } from 'lucide-react';
import { motion } from 'framer-motion';

const CATEGORIES = ['All', 'Education', 'Disaster Relief', 'Animals', 'Community', 'Medical'];

const Home = ({ campaigns, navigateTo }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [activeCategory, setActiveCategory] = useState('All');

    // Only show approved/active campaigns on the home page
    const activeCampaigns = campaigns.filter(c => c.status === 'active');

    const filteredCampaigns = activeCampaigns.filter(campaign => {
        const matchesSearch = campaign.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            campaign.category.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = activeCategory === 'All' || campaign.category === activeCategory;
        return matchesSearch && matchesCategory;
    });

    return (
        <div className="bg-slate-50 min-h-screen">
            {/* Custom Hero section inside Home page */}
            <section className="relative overflow-hidden pt-12 pb-20 lg:pt-16 lg:pb-24 bg-white border-b border-slate-100">
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[700px] h-[700px] bg-primary-50 rounded-full blur-3xl -z-10 opacity-70"></div>
                <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[500px] h-[500px] bg-secondary-50 rounded-full blur-3xl -z-10 opacity-60"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-12 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="lg:col-span-7 space-y-6"
                        >
                            <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-xs font-black tracking-wide uppercase border border-primary-100">
                                <Sparkles size={14} className="animate-pulse" />
                                <span>Crowdfunding India's Brightest Future</span>
                            </div>
                            <h1 className="text-4xl sm:text-6xl font-black text-slate-900 leading-[1.15]">
                                Direct Support. <br/>
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-indigo-600">Immediate Impact.</span>
                            </h1>
                            <p className="text-lg text-slate-600 max-w-xl leading-relaxed font-medium">
                                HopeFund connects you directly with families, NGOs, and medical emergencies needing critical assistance. 100% transparent. No hidden charges.
                            </p>
                            
                            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
                                <button
                                    onClick={() => navigateTo('dashboard')}
                                    className="w-full sm:w-auto bg-primary-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary-700 hover:shadow-xl hover:shadow-primary-100 transition-all active:scale-95 flex items-center justify-center gap-2 group cursor-pointer"
                                >
                                    Start a Campaign 
                                    <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                                <a
                                    href="#campaign-discover"
                                    className="w-full sm:w-auto bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 px-8 py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                                >
                                    Explore Fundraisers
                                </a>
                            </div>

                            {/* Trust metrics */}
                            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-100">
                                <div>
                                    <h4 className="text-3xl font-extrabold text-slate-900">₹8.4Cr+</h4>
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Funds Raised</p>
                                </div>
                                <div>
                                    <h4 className="text-3xl font-extrabold text-slate-900">14,200+</h4>
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Happy Donors</p>
                                </div>
                                <div>
                                    <h4 className="text-3xl font-extrabold text-slate-900">98.9%</h4>
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Success Rate</p>
                                </div>
                            </div>
                        </motion.div>

                        {/* Hero Image / Badge section */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="lg:col-span-5 relative"
                        >
                            <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop"
                                    alt="Kids Smiling"
                                    className="w-full h-full object-cover aspect-[4/3] hover:scale-105 transition-transform duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
                                <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-5 rounded-2xl shadow-lg border border-slate-100">
                                    <p className="text-xs font-bold text-primary-600 uppercase tracking-widest mb-1 flex items-center gap-1">
                                        <Award size={14} /> Featured Success
                                    </p>
                                    <h4 className="text-base font-bold text-slate-900 mb-2">Schooling Kits for 500+ Rural Girls</h4>
                                    <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                        <div className="h-full bg-secondary-500 w-full"></div>
                                    </div>
                                    <div className="flex justify-between items-center mt-3 text-xs font-bold text-slate-500">
                                        <span>₹5,20,000 Raised</span>
                                        <span className="text-secondary-600">100% Completed</span>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Campaign Discover Grid */}
            <section id="campaign-discover" className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-3">
                            Urgent <span className="text-primary-600">Fundraisers</span>
                        </h2>
                        <p className="text-slate-500 max-w-2xl font-medium text-base">
                            Join our active community backing verified NGO requests, emergency surgeries, and educational scholarships.
                        </p>
                    </div>

                    {/* Search bar */}
                    <div className="relative w-full max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search campaigns, causes..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl outline-none focus:border-primary-600 shadow-sm transition-all text-sm font-medium text-slate-800"
                        />
                    </div>
                </div>

                {/* Categories Tab list */}
                <div className="flex gap-2 overflow-x-auto pb-4 mb-8 -mx-4 px-4 scrollbar-none">
                    {CATEGORIES.map(category => (
                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`px-5 py-2.5 rounded-full font-bold text-sm whitespace-nowrap transition-all border cursor-pointer ${
                                activeCategory === category
                                    ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                                    : 'bg-white border-slate-200 text-slate-600 hover:border-slate-300'
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* Grid */}
                {filteredCampaigns.length > 0 ? (
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredCampaigns.map(campaign => {
                            const percentage = Math.min(Math.round((campaign.raised / campaign.goal) * 100), 100);
                            return (
                                <motion.div
                                    key={campaign.id}
                                    whileHover={{ y: -6 }}
                                    className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-100 group transition-all duration-300 flex flex-col justify-between"
                                >
                                    <div>
                                        <div className="relative h-48 overflow-hidden">
                                            <img
                                                src={campaign.image}
                                                alt={campaign.title}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                            />
                                            <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3.5 py-1.5 rounded-full text-xs font-black text-slate-800 border border-slate-200/50 shadow-sm">
                                                {campaign.category}
                                            </span>
                                        </div>

                                        <div className="p-6">
                                            <h3 
                                                onClick={() => navigateTo('campaign', { id: campaign.id })}
                                                className="text-lg font-bold text-slate-900 mb-3 line-clamp-2 min-h-[3.25rem] group-hover:text-primary-600 cursor-pointer transition-colors"
                                            >
                                                {campaign.title}
                                            </h3>

                                            <div className="space-y-4">
                                                <div className="flex justify-between items-end">
                                                    <div>
                                                        <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-0.5">Raised</p>
                                                        <p className="text-lg font-black text-slate-900">₹{campaign.raised.toLocaleString()}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest mb-0.5">Goal</p>
                                                        <p className="text-sm font-bold text-slate-600">₹{campaign.goal.toLocaleString()}</p>
                                                    </div>
                                                </div>

                                                <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-primary-600 rounded-full"
                                                        style={{ width: `${percentage}%` }}
                                                    ></div>
                                                </div>

                                                <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                                                    <span className="text-primary-600">{percentage}% Raised</span>
                                                    <span>{campaign.daysLeft} days left</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="px-6 pb-6 pt-2">
                                        <div className="grid grid-cols-2 gap-3">
                                            <button
                                                onClick={() => navigateTo('campaign', { id: campaign.id })}
                                                className="py-3 px-4 rounded-xl border border-slate-200 text-slate-700 font-bold text-xs hover:bg-slate-50 transition-all text-center cursor-pointer"
                                            >
                                                View Details
                                            </button>
                                            <button
                                                onClick={() => navigateTo('donate', { id: campaign.id })}
                                                className="py-3 px-4 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs hover:shadow-lg hover:shadow-primary-100 transition-all text-center cursor-pointer"
                                            >
                                                Donate
                                            </button>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                ) : (
                    <div className="bg-white rounded-3xl p-12 text-center border border-slate-100 max-w-lg mx-auto">
                        <ShieldAlert size={48} className="mx-auto text-slate-400 mb-4" />
                        <h4 className="text-xl font-bold text-slate-800 mb-2">No active campaigns found</h4>
                        <p className="text-slate-500 text-sm font-medium">Try adjusting your filters or search query to explore other opportunities.</p>
                    </div>
                )}
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-slate-900 text-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-xl mx-auto mb-16">
                        <span className="text-primary-400 text-xs font-black uppercase tracking-widest">Stories of Hope</span>
                        <h2 className="text-3xl sm:text-4xl font-extrabold mt-3">What Our Community Says</h2>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                quote: "HopeFund was a miracle. We raised ₹15 Lakhs for my father's lung surgery in just 4 days. The support from anonymous donors was overwhelming.",
                                name: "Ananya Sharma",
                                label: "Campaign Creator",
                                avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop"
                            },
                            {
                                quote: "I support HopeFund because they charge 0% platform fee for emergency needs. I can see the receipts, updates and verify that my money made an actual difference.",
                                name: "Vikram Malhotra",
                                label: "Monthly Donor",
                                avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop"
                            },
                            {
                                quote: "As a registered NGO, we find HopeFund's backer dashboard and donation reports very robust. The trust score system brings us continuous backing.",
                                name: "Save Rural Foundation",
                                label: "NGO Partner",
                                avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop"
                            }
                        ].map((t, idx) => (
                            <div key={idx} className="bg-slate-800/60 border border-slate-700/50 p-8 rounded-3xl flex flex-col justify-between">
                                <p className="text-slate-300 font-medium italic text-base mb-6 leading-relaxed">"{t.quote}"</p>
                                <div className="flex items-center gap-4">
                                    <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full object-cover" />
                                    <div>
                                        <h4 className="font-bold text-white text-sm">{t.name}</h4>
                                        <p className="text-xs text-primary-400 font-semibold">{t.label}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
