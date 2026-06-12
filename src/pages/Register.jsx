import React, { useState } from 'react';
import { Mail, Lock, User, Heart, Shield, ArrowRight, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const Register = ({ onRegister, navigateTo }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('backer'); // backer or creator
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (!name || !email || !password) {
            setError('Please fill in all fields');
            return;
        }

        setIsLoading(true);
        setTimeout(() => {
            setIsLoading(false);
            onRegister({
                name,
                email,
                role,
                avatar: role === 'creator' 
                    ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop'
                    : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop'
            });
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 sm:p-6 relative overflow-hidden">
            {/* Background design accents */}
            <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary-600/30 rounded-full blur-[120px] -z-10 animate-pulse"></div>
            <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] -z-10"></div>

            <div className="w-full max-w-lg bg-slate-800/40 backdrop-blur-xl border border-slate-700/50 rounded-[2rem] overflow-hidden shadow-2xl p-8 sm:p-12">
                <button
                    onClick={() => navigateTo('login')}
                    className="flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-white transition-colors mb-8 cursor-pointer"
                >
                    <ArrowLeft size={16} /> Back to Login
                </button>

                <div className="flex items-center gap-2 mb-6">
                    <div className="bg-primary-600 p-2 rounded-xl text-white">
                        <Heart size={20} fill="currentColor" />
                    </div>
                    <span className="text-lg font-black tracking-tight text-white">HopeFund</span>
                </div>

                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-2">Create Account</h2>
                <p className="text-slate-400 text-sm font-medium mb-6">Join our network of mutual support and change lives.</p>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-bold p-4 rounded-xl mb-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Role selector */}
                    <div>
                        <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">I want to join as a:</label>
                        <div className="grid grid-cols-2 gap-3">
                            <button
                                type="button"
                                onClick={() => setRole('backer')}
                                className={`py-3 rounded-xl font-bold text-sm border transition-all cursor-pointer ${
                                    role === 'backer'
                                        ? 'bg-primary-600 border-primary-600 text-white shadow-lg shadow-primary-500/20'
                                        : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:border-slate-600'
                                }`}
                            >
                                Backer (Donor)
                            </button>
                            <button
                                type="button"
                                onClick={() => setRole('creator')}
                                className={`py-3 rounded-xl font-bold text-sm border transition-all cursor-pointer ${
                                    role === 'creator'
                                        ? 'bg-primary-600 border-primary-600 text-white shadow-lg shadow-primary-500/20'
                                        : 'bg-slate-800/40 border-slate-700 text-slate-400 hover:border-slate-600'
                                }`}
                            >
                                Campaign Creator
                            </button>
                        </div>
                    </div>

                    <div className="relative">
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={18} />
                        <input
                            type="text"
                            placeholder="Full name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-12 pr-4 py-3.5 bg-slate-800/60 border border-slate-700 rounded-xl text-white placeholder:text-slate-500 text-sm font-medium outline-none focus:border-primary-500 transition-all"
                        />
                    </div>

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
                            placeholder="Create password"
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
                                Get Started <ArrowRight size={18} />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-8 pt-6 border-t border-slate-700/30 text-center">
                    <p className="text-slate-400 text-xs font-medium">
                        Already have an account?{' '}
                        <button
                            onClick={() => navigateTo('login')}
                            className="text-primary-400 hover:underline font-bold cursor-pointer"
                        >
                            Sign In
                        </button>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
