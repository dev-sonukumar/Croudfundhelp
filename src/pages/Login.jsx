import React, { useState } from 'react';
import { Mail, Lock, Heart, Shield, ArrowRight, UserCheck, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = ({ onLogin, navigateTo }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            // Dynamic mock profiles mapping
            if (email === 'admin@hopefund.org') {
                onLogin({ name: 'Super Admin', email, role: 'admin', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop' });
            } else if (email === 'creator@hopefund.org') {
                onLogin({ name: 'Amit NGO Director', email, role: 'creator', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop' });
            } else {
                onLogin({ name: 'Rahul Sen (Backer)', email, role: 'backer', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop' });
            }
        }, 1200);
    };

    const handleQuickLogin = (role) => {
        setIsLoading(true);
        setError('');
        setTimeout(() => {
            setIsLoading(false);
            if (role === 'admin') {
                onLogin({ name: 'Super Admin', email: 'admin@hopefund.org', role: 'admin', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop' });
            } else if (role === 'creator') {
                onLogin({ name: 'Amit NGO Director', email: 'creator@hopefund.org', role: 'creator', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop' });
            } else {
                onLogin({ name: 'Rahul Sen (Backer)', email: 'backer@hopefund.org', role: 'backer', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop' });
            }
        }, 500);
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
            {/* Background design accents */}
            <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-primary-600/30 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] -z-10"></div>

            <div className="w-full max-w-5xl grid md:grid-cols-12 bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-[2rem] overflow-hidden shadow-2xl">
                {/* Left pane: Form */}
                <div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-between min-h-[550px]">
                    <div>
                        <button
                            onClick={() => navigateTo('home')}
                            className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors mb-8 cursor-pointer"
                        >
                            <ArrowLeft size={16} /> Back to Home
                        </button>

                        <div className="flex items-center gap-2 mb-6">
                            <div className="bg-primary-600 p-2 rounded-xl text-white">
                                <Heart size={20} fill="currentColor" />
                            </div>
                            <span className="text-lg font-black tracking-tight text-white">HopeFund</span>
                        </div>

                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">Welcome Back</h2>
                        <p className="text-slate-400 text-sm font-medium mb-6">Sign in to manage your fundraisers and donation histories.</p>

                        {error && (
                            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold p-4 rounded-xl mb-4">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="relative">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="email"
                                    placeholder="Email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-800/60 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 text-sm font-medium outline-none focus:border-primary-500 transition-all"
                                />
                            </div>

                            <div className="relative">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3.5 bg-slate-800/60 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 text-sm font-medium outline-none focus:border-primary-500 transition-all"
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 rounded-xl transition-all shadow-lg shadow-primary-500/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                            >
                                {isLoading ? (
                                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                ) : (
                                    <>
                                        Sign In <ArrowRight size={18} />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    <div className="mt-8 pt-6 border-t border-slate-700/30 text-center sm:text-left">
                        <p className="text-slate-400 text-xs font-medium">
                            Don't have an account?{' '}
                            <button
                                onClick={() => navigateTo('register')}
                                className="text-primary-400 hover:underline font-bold cursor-pointer"
                            >
                                Create Account
                            </button>
                        </p>
                    </div>
                </div>

                {/* Right pane: Quick Profiles Info */}
                <div className="md:col-span-5 bg-slate-800/70 border-l border-slate-700/50 p-8 sm:p-12 flex flex-col justify-between">
                    <div>
                        <h3 className="text-lg font-black text-white mb-6 flex items-center gap-2">
                            <Shield className="text-primary-500" size={20} /> Evaluation Profiles
                        </h3>
                        <p className="text-slate-400 text-xs font-medium mb-6 leading-relaxed">
                            For ease of college project examination, skip signing up by instantly entering as any of our pre-configured personas.
                        </p>

                        <div className="space-y-3">
                            {[
                                {
                                    role: 'backer',
                                    title: 'Backer (Donor Profile)',
                                    desc: 'View backed campaigns and download 80G tax receipts.',
                                    color: 'border-primary-500/20 hover:border-primary-500 bg-primary-500/5 hover:bg-primary-500/10'
                                },
                                {
                                    role: 'creator',
                                    title: 'Creator (NGO Organizer)',
                                    desc: 'Launch campaigns, add updates, track donations.',
                                    color: 'border-secondary-500/20 hover:border-secondary-500 bg-secondary-500/5 hover:bg-secondary-500/10'
                                },
                                {
                                    role: 'admin',
                                    title: 'System Admin Moderator',
                                    desc: 'Moderate campaigns, approve requests, explore global analytics.',
                                    color: 'border-amber-500/20 hover:border-amber-500 bg-amber-500/5 hover:bg-amber-500/10'
                                }
                            ].map((p, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    onClick={() => handleQuickLogin(p.role)}
                                    className={`w-full p-4 rounded-xl border text-left transition-all group flex items-start justify-between cursor-pointer ${p.color}`}
                                >
                                    <div>
                                        <h4 className="font-bold text-slate-200 text-sm group-hover:text-white transition-colors">{p.title}</h4>
                                        <p className="text-[11px] text-slate-400 mt-1 leading-normal">{p.desc}</p>
                                    </div>
                                    <UserCheck size={16} className="text-slate-500 group-hover:text-white mt-0.5" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="hidden md:block text-slate-500 text-[10px] font-bold text-center uppercase tracking-widest mt-8">
                        Secured by HopeFund Shield
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
