import React, { useState, useEffect } from 'react';
import { X, CreditCard, ShieldCheck, Heart, Smartphone, Landmark, Scan, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const DonationModal = ({ campaign, onClose }) => {
    const [step, setStep] = useState(1); // 1: Amount, 2: Payment Method, 3: Details/QR, 4: Success
    const [amount, setAmount] = useState('1000');
    const [paymentMethod, setPaymentMethod] = useState(null);
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleAmountSubmit = (e) => {
        e.preventDefault();
        setStep(2);
    };

    const handlePaymentMethodSelect = (method) => {
        setPaymentMethod(method);
        setStep(3);
    };

    const handleFinalPayment = (e) => {
        if (e) e.preventDefault();
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            setIsSuccess(true);
            setStep(4);
        }, 2000);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                className="relative bg-white w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden min-h-[500px] flex flex-col"
            >
                {/* Razorpay-style Header */}
                <div className="bg-slate-900 text-white p-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary-600 p-1.5 rounded-lg">
                            <Heart size={20} fill="currentColor" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">HopeFund Checkout</p>
                            <h3 className="text-sm font-bold truncate max-w-[200px] leading-none">₹{amount} for {campaign.title}</h3>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-slate-400 hover:text-white transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8">
                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.form
                                key="step1"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                onSubmit={handleAmountSubmit}
                                className="space-y-6"
                            >
                                <div>
                                    <label className="block text-sm font-bold text-slate-700 mb-4">Select Donation Amount</label>
                                    <div className="grid grid-cols-3 gap-3 mb-4">
                                        {['500', '1000', '2000', '5000', '10000'].map((val) => (
                                            <button
                                                key={val}
                                                type="button"
                                                onClick={() => setAmount(val)}
                                                className={`py-3 rounded-xl font-bold border-2 transition-all ${amount === val
                                                    ? 'border-primary-600 bg-primary-50 text-primary-600 shadow-sm'
                                                    : 'border-slate-100 text-slate-600 hover:border-slate-200'
                                                    }`}
                                            >
                                                ₹{val}
                                            </button>
                                        ))}
                                        <div className="relative">
                                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">₹</span>
                                            <input
                                                type="number"
                                                placeholder="Custom"
                                                value={['500', '1000', '2000', '5000', '10000'].includes(amount) ? '' : amount}
                                                onChange={(e) => setAmount(e.target.value)}
                                                className="w-full pl-8 pr-4 py-3 rounded-xl border-2 border-slate-100 font-bold focus:border-primary-600 outline-none placeholder:text-slate-400"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-primary-600 text-white font-bold py-4 rounded-2xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-100"
                                >
                                    Proceed to Payment
                                </button>
                            </motion.form>
                        )}

                        {step === 2 && (
                            <motion.div
                                key="step2"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-6"
                            >
                                <div className="flex items-center gap-2 mb-4">
                                    <button onClick={() => setStep(1)} className="p-1 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
                                        <ArrowLeft size={20} />
                                    </button>
                                    <h4 className="font-bold text-slate-700">Select Payment Method</h4>
                                </div>

                                <div className="grid gap-3">
                                    <button
                                        onClick={() => handlePaymentMethodSelect('upi')}
                                        className="flex items-center justify-between p-5 rounded-2xl border-2 border-slate-100 hover:border-primary-600 hover:bg-primary-50 transition-all group"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 group-hover:bg-white group-hover:text-primary-600 transition-colors">
                                                <Smartphone size={24} />
                                            </div>
                                            <div className="text-left">
                                                <p className="font-bold text-slate-900 group-hover:text-primary-700">UPI / QR</p>
                                                <p className="text-xs text-slate-500">Google Pay, PhonePe, Paytm</p>
                                            </div>
                                        </div>
                                        <span className="text-primary-600 font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            Select <CheckCircle2 size={16} />
                                        </span>
                                    </button>

                                    <button
                                        onClick={() => handlePaymentMethodSelect('card')}
                                        className="flex items-center justify-between p-5 rounded-2xl border-2 border-slate-100 hover:border-primary-600 hover:bg-primary-50 transition-all group"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 group-hover:bg-white group-hover:text-primary-600 transition-colors">
                                                <CreditCard size={24} />
                                            </div>
                                            <div className="text-left">
                                                <p className="font-bold text-slate-900 group-hover:text-primary-700">Card</p>
                                                <p className="text-xs text-slate-500">Visa, Mastercard, RuPay, Maestro</p>
                                            </div>
                                        </div>
                                        <span className="text-primary-600 font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            Select <CheckCircle2 size={16} />
                                        </span>
                                    </button>

                                    <button
                                        onClick={() => handlePaymentMethodSelect('netbanking')}
                                        className="flex items-center justify-between p-5 rounded-2xl border-2 border-slate-100 hover:border-primary-600 hover:bg-primary-50 transition-all group"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center text-slate-600 group-hover:bg-white group-hover:text-primary-600 transition-colors">
                                                <Landmark size={24} />
                                            </div>
                                            <div className="text-left">
                                                <p className="font-bold text-slate-900 group-hover:text-primary-700">Netbanking</p>
                                                <p className="text-xs text-slate-500">All major Indian banks</p>
                                            </div>
                                        </div>
                                        <span className="text-primary-600 font-bold flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                            Select <CheckCircle2 size={16} />
                                        </span>
                                    </button>
                                </div>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div
                                key="step3"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -10 }}
                                className="space-y-6"
                            >
                                <div className="flex items-center gap-2">
                                    <button onClick={() => setStep(2)} className="p-1 hover:bg-slate-100 rounded-full transition-colors text-slate-500">
                                        <ArrowLeft size={20} />
                                    </button>
                                    <h4 className="font-bold text-slate-700">
                                        {paymentMethod === 'upi' ? 'UPI / QR Payment' : paymentMethod === 'card' ? 'Card Details' : 'Netbanking'}
                                    </h4>
                                </div>

                                {paymentMethod === 'upi' ? (
                                    <div className="text-center space-y-6">
                                        <div className="bg-slate-50 p-6 rounded-3xl border-2 border-dashed border-slate-200 inline-block mx-auto relative group">
                                            <img
                                                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi://pay?pa=hopefund@upi&pn=HopeFund&am=${amount}&cu=INR`}
                                                alt="UPI QR Code"
                                                className="w-48 h-48 mx-auto"
                                            />
                                            <div className="absolute inset-0 bg-white/80 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-3xl transition-opacity cursor-pointer" onClick={() => handleFinalPayment()}>
                                                <p className="font-bold text-primary-600">Simulate Scan</p>
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <p className="text-sm font-bold text-slate-900">Scan QR to pay ₹{amount}</p>
                                            <p className="text-xs text-slate-500">Scan with Google Pay, PhonePe, or any UPI app</p>
                                        </div>
                                        <div className="divider flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest px-4">
                                            <div className="h-px flex-1 bg-slate-100"></div>
                                            <span>Or use UPI ID</span>
                                            <div className="h-px flex-1 bg-slate-100"></div>
                                        </div>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                placeholder="yourname@upi"
                                                className="w-full px-6 py-4 rounded-2xl border-2 border-slate-100 font-medium focus:border-primary-600 outline-none"
                                            />
                                            <button
                                                onClick={() => handleFinalPayment()}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-slate-900 text-white px-4 py-2 rounded-xl text-xs font-bold hover:bg-primary-600 transition-colors"
                                            >
                                                Pay Now
                                            </button>
                                        </div>
                                    </div>
                                ) : paymentMethod === 'card' ? (
                                    <form onSubmit={handleFinalPayment} className="space-y-6">
                                        <div className="space-y-4">
                                            <div className="relative">
                                                <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                                <input
                                                    required
                                                    type="text"
                                                    placeholder="Card Number"
                                                    className="w-full pl-12 pr-4 py-4 rounded-xl border-2 border-slate-100 font-medium focus:border-primary-600 outline-none"
                                                />
                                            </div>
                                            <div className="grid grid-cols-2 gap-4">
                                                <input
                                                    required
                                                    type="text"
                                                    placeholder="MM / YY"
                                                    className="w-full px-4 py-4 rounded-xl border-2 border-slate-100 font-medium focus:border-primary-600 outline-none"
                                                />
                                                <input
                                                    required
                                                    type="text"
                                                    placeholder="CVV"
                                                    className="w-full px-4 py-4 rounded-xl border-2 border-slate-100 font-medium focus:border-primary-600 outline-none"
                                                />
                                            </div>
                                            <input
                                                required
                                                type="text"
                                                placeholder="Card Holder Name"
                                                className="w-full px-6 py-4 rounded-xl border-2 border-slate-100 font-medium focus:border-primary-600 outline-none"
                                            />
                                        </div>
                                        <button
                                            disabled={isProcessing}
                                            type="submit"
                                            className="w-full bg-primary-600 text-white font-bold py-4 rounded-2xl hover:bg-primary-700 transition-all shadow-lg shadow-primary-100 disabled:opacity-50"
                                        >
                                            {isProcessing ? 'Processing Securely...' : `Pay ₹${amount}`}
                                        </button>
                                    </form>
                                ) : (
                                    <div className="space-y-6">
                                        <p className="text-sm text-slate-500">Select your bank to continue</p>
                                        <div className="grid grid-cols-2 gap-3">
                                            {['HDFC', 'ICICI', 'SBI', 'Axis', 'Kotak', 'Others'].map(bank => (
                                                <button
                                                    key={bank}
                                                    onClick={() => handleFinalPayment()}
                                                    className="p-4 rounded-xl border-2 border-slate-100 font-bold text-slate-700 hover:border-primary-600 hover:bg-primary-50 transition-all"
                                                >
                                                    {bank}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </motion.div>
                        )}

                        {step === 4 && (
                            <motion.div
                                key="step4"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="flex-1 flex flex-col items-center justify-center p-8 text-center"
                            >
                                <div className="w-24 h-24 bg-secondary-100 text-secondary-600 rounded-full flex items-center justify-center mb-6 shadow-secondary-50 shadow-inner">
                                    <CheckCircle2 size={48} />
                                </div>
                                <h3 className="text-3xl font-black text-slate-900 mb-4">Payment Successful!</h3>
                                <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                    Your contribution of <span className="font-bold text-primary-600">₹{amount}</span> has been received. A receipt will be sent to your email shortly.
                                </p>
                                <div className="bg-slate-50 p-6 rounded-3xl w-full mb-8 space-y-2 border border-slate-100">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest text-left">Transaction ID</p>
                                    <p className="font-mono text-sm text-slate-700 text-left truncate">PAY_HUND_MARK_{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="w-full bg-slate-900 text-white font-bold py-4 rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-200"
                                >
                                    Return to Site
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>

                {/* Secure Footer */}
                <div className="bg-slate-50 p-4 border-t border-slate-100 flex items-center justify-center gap-6">
                    <div className="flex items-center gap-1.5 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all">
                        <div className="bg-primary-700 text-white text-[8px] font-black px-1 rounded-sm uppercase italic">Razorpay</div>
                        <span className="text-[10px] font-bold text-slate-500">TRUSTED BY 50L+ BUSINESSES</span>
                    </div>
                    <div className="h-4 w-px bg-slate-200"></div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                        <ShieldCheck size={12} className="text-secondary-600" />
                        SECURE PAYMENTS
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default DonationModal;
