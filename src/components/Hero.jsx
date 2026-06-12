import React from 'react';
import { PlayCircle, ShieldCheck, ArrowRight, Heart } from 'lucide-react';
import { motion } from 'framer-motion';

const Hero = () => {
    return (
        <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32 bg-white">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[800px] h-[800px] bg-primary-50 rounded-full blur-3xl -z-10 opacity-60"></div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/4 w-[600px] h-[600px] bg-secondary-50 rounded-full blur-3xl -z-10 opacity-60"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 px-4 py-2 rounded-full text-sm font-bold mb-6">
                            <ShieldCheck size={18} />
                            <span>Trusted by 2M+ Donors Worldwide</span>
                        </div>
                        <h1 className="text-5xl lg:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-6">
                            Empower <span className="text-primary-600">Change</span> Through Collective Kindness
                        </h1>
                        <p className="text-xl text-slate-600 mb-10 leading-relaxed max-w-xl">
                            HopeFund is the world's most trusted fundraising platform. Start your campaign in minutes and reach millions of hearts ready to help.
                        </p>
                        <div className="flex flex-col sm:flex-row items-center gap-4">
                            <button className="w-full sm:w-auto bg-primary-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-primary-700 transition-all shadow-xl shadow-primary-200 hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center gap-2">
                                Start a HopeFund <ArrowRight size={20} />
                            </button>
                            <button className="w-full sm:w-auto bg-white text-slate-900 border-2 border-slate-100 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                                <PlayCircle size={20} className="text-primary-600" />
                                See How it Works
                            </button>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative"
                    >
                        <div className="relative rounded-3xl overflow-hidden shadow-2xl skew-y-1">
                            <img
                                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"
                                alt="Community helping each other"
                                className="w-full h-auto object-cover aspect-[4/3]"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                            <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-6 rounded-2xl shadow-lg flex items-center justify-between">
                                <div>
                                    <p className="text-sm font-bold text-slate-500 uppercase tracking-widest mb-1">Recent Success</p>
                                    <p className="text-lg font-bold text-slate-900">Clean Water for All Village</p>
                                </div>
                                <div className="bg-secondary-500 text-white px-4 py-2 rounded-xl font-bold">
                                    ₹4,50,000 Raised
                                </div>
                            </div>
                        </div>

                        {/* Floating stats card */}
                        <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 border border-slate-50">
                            <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center text-primary-600">
                                <Heart size={24} fill="currentColor" />
                            </div>
                            <div>
                                <p className="text-2xl font-black text-slate-900">12.5k</p>
                                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Donations Today</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
