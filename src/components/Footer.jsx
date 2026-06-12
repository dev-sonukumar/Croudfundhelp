import React from 'react';
import { Heart, Instagram, Twitter, Facebook, Youtube } from 'lucide-react';

const Footer = ({ navigateTo }) => {
    return (
        <footer className="bg-slate-900 text-white pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-6">
                        <div 
                            onClick={() => navigateTo('home')}
                            className="flex items-center gap-2 cursor-pointer group"
                        >
                            <div className="bg-primary-600 p-2 rounded-lg text-white shadow-md group-hover:bg-primary-700 transition-colors">
                                <Heart size={24} fill="currentColor" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight">HopeFund</span>
                        </div>
                        <p className="text-slate-400 leading-relaxed">
                            Making a difference together. Join our global community of donors and change-makers.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-primary-600 transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-primary-600 transition-colors">
                                <Instagram size={20} />
                            </a>
                            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-primary-600 transition-colors">
                                <Facebook size={20} />
                            </a>
                            <a href="#" className="p-2 bg-slate-800 rounded-lg hover:bg-primary-600 transition-colors">
                                <Youtube size={20} />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Fundraise for</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li><button onClick={() => navigateTo('home')} className="hover:text-primary-400 transition-colors cursor-pointer text-left">Medical Expenses</button></li>
                            <li><button onClick={() => navigateTo('home')} className="hover:text-primary-400 transition-colors cursor-pointer text-left">Education</button></li>
                            <li><button onClick={() => navigateTo('home')} className="hover:text-primary-400 transition-colors cursor-pointer text-left">Communities</button></li>
                            <li><button onClick={() => navigateTo('home')} className="hover:text-primary-400 transition-colors cursor-pointer text-left">Animals</button></li>
                            <li><button onClick={() => navigateTo('home')} className="hover:text-primary-400 transition-colors cursor-pointer text-left">Environment</button></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Resources</h4>
                        <ul className="space-y-4 text-slate-400">
                            <li><button onClick={() => navigateTo('analytics')} className="hover:text-primary-400 transition-colors cursor-pointer text-left">Success Metrics</button></li>
                            <li><button onClick={() => navigateTo('home')} className="hover:text-primary-400 transition-colors cursor-pointer text-left font-medium">How HopeFund works</button></li>
                            <li><button onClick={() => navigateTo('login')} className="hover:text-primary-400 transition-colors cursor-pointer text-left">Donor Portal</button></li>
                            <li><button onClick={() => navigateTo('register')} className="hover:text-primary-400 transition-colors cursor-pointer text-left">Create Campaign</button></li>
                            <li><button onClick={() => navigateTo('home')} className="hover:text-primary-400 transition-colors cursor-pointer text-left">Safety Center</button></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-lg font-bold mb-6">Join our Newsletter</h4>
                        <p className="text-slate-400 mb-6">Get updates on the latest campaigns and success stories.</p>
                        <form className="flex flex-col gap-3" onSubmit={(e) => { e.preventDefault(); alert('Subscribed to Newsletter!'); }}>
                            <input
                                required
                                type="email"
                                placeholder="Enter your email"
                                className="bg-slate-800 border-none rounded-xl px-4 py-3 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-primary-500 outline-none text-sm font-medium"
                            />
                            <button type="submit" className="bg-primary-600 hover:bg-primary-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg text-xs cursor-pointer">
                                Subscribe
                            </button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <p className="text-slate-500 text-sm italic">
                        © 2026 HopeFund. All rights reserved.
                    </p>
                    <div className="flex gap-8 text-sm text-slate-500">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                        <a href="#" className="hover:text-white transition-colors">Cookies</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
