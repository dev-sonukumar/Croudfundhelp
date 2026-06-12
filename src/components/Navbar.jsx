import React, { useState } from 'react';
import { Heart, Menu, X, Search, ChevronDown, LayoutDashboard, ShieldCheck, BarChart, LogOut, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ currentUser, onLogout, navigateTo }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);

    const handleProfileOptionClick = (page) => {
        setIsProfileOpen(false);
        setIsOpen(false);
        navigateTo(page);
    };

    return (
        <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    
                    {/* Logo */}
                    <div 
                        onClick={() => navigateTo('home')}
                        className="flex items-center gap-2 cursor-pointer group"
                    >
                        <div className="bg-primary-600 p-2 rounded-xl text-white shadow-md group-hover:bg-primary-700 transition-colors">
                            <Heart size={22} fill="currentColor" />
                        </div>
                        <span className="text-xl font-black tracking-tight text-slate-900">HopeFund</span>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-6">
                        <button 
                            onClick={() => navigateTo('home')} 
                            className="text-slate-600 hover:text-primary-600 font-bold text-sm cursor-pointer transition-colors"
                        >
                            Discover
                        </button>
                        <button 
                            onClick={() => navigateTo('analytics')} 
                            className="text-slate-600 hover:text-primary-600 font-bold text-sm cursor-pointer transition-colors"
                        >
                            Metrics
                        </button>

                        <div className="flex items-center gap-4 border-l border-slate-200 pl-6">
                            
                            {/* Profile Dropdown or Sign In */}
                            {currentUser ? (
                                <div className="relative">
                                    <button
                                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                                        className="flex items-center gap-2 py-1.5 px-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-all cursor-pointer"
                                    >
                                        <img 
                                            src={currentUser.avatar} 
                                            alt={currentUser.name} 
                                            className="w-7 h-7 rounded-full object-cover border border-primary-100"
                                        />
                                        <span className="text-xs font-bold text-slate-700 max-w-[100px] truncate">{currentUser.name}</span>
                                        <ChevronDown size={14} className="text-slate-400" />
                                    </button>

                                    {/* Dropdown Options */}
                                    <AnimatePresence>
                                        {isProfileOpen && (
                                            <>
                                                <div 
                                                    className="fixed inset-0 z-40" 
                                                    onClick={() => setIsProfileOpen(false)}
                                                />
                                                <motion.div
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: 10 }}
                                                    className="absolute right-0 mt-2 w-56 bg-white border border-slate-150 rounded-2xl shadow-xl py-2 z-50 overflow-hidden"
                                                >
                                                    <div className="px-4 py-2.5 border-b border-slate-100">
                                                        <p className="text-[10px] font-extrabold text-slate-450 uppercase tracking-widest">Signed in as</p>
                                                        <p className="text-xs font-bold text-slate-800 truncate">{currentUser.email}</p>
                                                    </div>
                                                    
                                                    <button
                                                        onClick={() => handleProfileOptionClick('dashboard')}
                                                        className="w-full text-left px-4 py-2.5 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                                                    >
                                                        <LayoutDashboard size={14} /> My Dashboard
                                                    </button>

                                                    {currentUser.role === 'admin' && (
                                                        <>
                                                            <button
                                                                onClick={() => handleProfileOptionClick('admin')}
                                                                className="w-full text-left px-4 py-2.5 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                                                            >
                                                                <ShieldCheck size={14} /> Admin Moderation
                                                            </button>
                                                            <button
                                                                onClick={() => handleProfileOptionClick('analytics')}
                                                                className="w-full text-left px-4 py-2.5 hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
                                                            >
                                                                <BarChart size={14} /> Analytics
                                                            </button>
                                                        </>
                                                    )}

                                                    <button
                                                        onClick={() => {
                                                            setIsProfileOpen(false);
                                                            onLogout();
                                                        }}
                                                        className="w-full text-left px-4 py-2.5 hover:bg-red-50 text-red-650 font-bold text-xs flex items-center gap-2 border-t border-slate-100 transition-colors cursor-pointer"
                                                    >
                                                        <LogOut size={14} /> Log Out
                                                    </button>
                                                </motion.div>
                                            </>
                                        )}
                                    </AnimatePresence>
                                </div>
                            ) : (
                                <div className="flex items-center gap-3">
                                    <button 
                                        onClick={() => navigateTo('login')}
                                        className="text-slate-700 hover:text-primary-600 font-bold text-xs cursor-pointer py-2 px-3.5"
                                    >
                                        Sign In
                                    </button>
                                    <button 
                                        onClick={() => navigateTo('register')}
                                        className="bg-primary-600 hover:bg-primary-750 text-white font-bold text-xs px-4 py-2.5 rounded-xl cursor-pointer shadow-md hover:shadow-lg transition-all active:scale-95"
                                    >
                                        Join HopeFund
                                    </button>
                                </div>
                            )}

                        </div>
                    </div>

                    {/* Mobile menu button */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-slate-600 p-2 cursor-pointer"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="md:hidden bg-white border-t border-slate-100 py-4 px-4 space-y-3">
                    <button 
                        onClick={() => { setIsOpen(false); navigateTo('home'); }} 
                        className="block w-full text-left text-slate-700 hover:text-primary-600 font-bold py-2 text-sm cursor-pointer"
                    >
                        Discover
                    </button>
                    <button 
                        onClick={() => { setIsOpen(false); navigateTo('analytics'); }} 
                        className="block w-full text-left text-slate-700 hover:text-primary-600 font-bold py-2 text-sm cursor-pointer"
                    >
                        Metrics
                    </button>

                    {currentUser ? (
                        <div className="pt-3 border-t border-slate-100 space-y-3">
                            <div className="flex items-center gap-2 px-2 py-1">
                                <img src={currentUser.avatar} alt={currentUser.name} className="w-8 h-8 rounded-full object-cover" />
                                <div>
                                    <p className="text-xs font-bold text-slate-900">{currentUser.name}</p>
                                    <p className="text-[10px] text-slate-400">{currentUser.email}</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => { setIsOpen(false); navigateTo('dashboard'); }} 
                                className="block w-full text-left text-slate-600 hover:text-primary-600 font-bold py-2 text-xs flex items-center gap-2 cursor-pointer"
                            >
                                <LayoutDashboard size={14} /> My Dashboard
                            </button>
                            {currentUser.role === 'admin' && (
                                <>
                                    <button 
                                        onClick={() => { setIsOpen(false); navigateTo('admin'); }} 
                                        className="block w-full text-left text-slate-600 hover:text-primary-600 font-bold py-2 text-xs flex items-center gap-2 cursor-pointer"
                                    >
                                        <ShieldCheck size={14} /> Admin Moderation
                                    </button>
                                    <button 
                                        onClick={() => { setIsOpen(false); navigateTo('analytics'); }} 
                                        className="block w-full text-left text-slate-600 hover:text-primary-600 font-bold py-2 text-xs flex items-center gap-2 cursor-pointer"
                                    >
                                        <BarChart size={14} /> Analytics
                                    </button>
                                </>
                            )}
                            <button 
                                onClick={() => { setIsOpen(false); onLogout(); }} 
                                className="block w-full text-left text-red-650 hover:bg-red-50 font-bold py-2 px-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer border-t border-slate-50"
                            >
                                <LogOut size={14} /> Log Out
                            </button>
                        </div>
                    ) : (
                        <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-3">
                            <button 
                                onClick={() => { setIsOpen(false); navigateTo('login'); }}
                                className="py-2.5 text-center text-slate-700 border border-slate-200 rounded-xl font-bold text-xs cursor-pointer hover:bg-slate-50"
                            >
                                Sign In
                            </button>
                            <button 
                                onClick={() => { setIsOpen(false); navigateTo('register'); }}
                                className="py-2.5 text-center bg-primary-600 text-white rounded-xl font-bold text-xs cursor-pointer shadow-md"
                            >
                                Join Us
                            </button>
                        </div>
                    )}
                </div>
            )}
        </nav>
    );
};

export default Navbar;
