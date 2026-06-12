import React, { useState, useEffect } from 'react';
import { ShieldCheck, Heart, Landmark, CreditCard, Smartphone, CheckCircle2, FileText, ArrowLeft, Printer, ShieldCheck as SecureIcon, Volume2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const PaymentPage = ({ navigateParams, campaigns, onAddDonation, navigateTo }) => {
    // If it's a historical receipt only
    const isReceiptOnly = navigateParams?.receiptOnly || false;
    const historicalReceipt = navigateParams?.receiptData || null;

    const [step, setStep] = useState(isReceiptOnly ? 3 : 1); // 1: Method selection, 2: Payment forms, 3: Success Receipt
    const [paymentMethod, setPaymentMethod] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    
    // Card inputs
    const [cardNumber, setCardNumber] = useState('');
    const [cardExpiry, setCardExpiry] = useState('');
    const [cardCvv, setCardCvv] = useState('');
    const [cardName, setCardName] = useState('');

    // OTP simulation
    const [otpStep, setOtpStep] = useState(false);
    const [otpCode, setOtpCode] = useState('');

    // Donation details
    const campaignId = navigateParams?.id;
    const amount = navigateParams?.amount || 1000;
    const donorName = navigateParams?.donorName || 'Anonymous';
    const donorEmail = navigateParams?.donorEmail || 'backer@hopefund.org';
    const message = navigateParams?.message || '';

    const campaignObj = campaigns.find(c => c.id === parseInt(campaignId) || c.id === campaignId);

    // Dynamic Txn details (stateful so it does not re-randomize on render)
    const [txnId] = useState(historicalReceipt?.txnId || `PAY_HUND_MARK_${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
    const [txnDate] = useState(historicalReceipt?.date || new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }));

    // Confetti particles state
    const [particles, setParticles] = useState([]);

    // Voice response on success
    const speakSuccess = (amt) => {
        if ('speechSynthesis' in window) {
            try {
                window.speechSynthesis.cancel();
                const utterance = new SpeechSynthesisUtterance(`Thank you! Payment of ${amt} rupees received successfully on HopeFund.`);
                utterance.pitch = 1.1;
                utterance.rate = 1.0;
                window.speechSynthesis.speak(utterance);
            } catch (err) {
                console.error("Speech Synthesis Error", err);
            }
        }
    };

    // Trigger confetti particles
    const triggerConfetti = () => {
        const tempParticles = Array.from({ length: 40 }).map((_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: -10 - Math.random() * 20,
            size: 5 + Math.random() * 8,
            color: ['#0ea5e9', '#22c55e', '#a855f7', '#f43f5e', '#eab308'][Math.floor(Math.random() * 5)],
            delay: Math.random() * 0.5,
            duration: 2 + Math.random() * 2,
            rotate: Math.random() * 360
        }));
        setParticles(tempParticles);
    };

    const handleMethodSelect = (method) => {
        setPaymentMethod(method);
        setStep(2);
    };

    const handleBackToMethods = () => {
        setStep(1);
        setOtpStep(false);
    };

    const handleFinalPayment = () => {
        setIsProcessing(true);
        setTimeout(() => {
            setIsProcessing(false);
            if (paymentMethod === 'card' && !otpStep) {
                setOtpStep(true);
            } else {
                completeTransaction();
            }
        }, 1800);
    };

    const completeTransaction = () => {
        // Record donation in global ledger
        if (!isReceiptOnly && campaignObj) {
            onAddDonation({
                campaignId: campaignObj.id,
                amount: amount,
                donorName: donorName,
                donorEmail: donorEmail,
                message: message,
                txnId: txnId,
                date: txnDate,
                paymentMethod: paymentMethod
            });
        }
        
        setStep(3);
        triggerConfetti();
        speakSuccess(amount);
    };

    const handlePrint = () => {
        window.print();
    };

    return (
        <div className="bg-slate-50 min-h-screen py-12 print:bg-white print:py-0">
            <div className="max-w-2xl mx-auto px-4 sm:px-6">
                
                {/* Print media custom hidden elements */}
                <div className="hidden print:block text-slate-800 p-8 space-y-6">
                    <div className="flex justify-between items-center border-b pb-4">
                        <div>
                            <h1 className="text-2xl font-black text-slate-900">HopeFund Invoice</h1>
                            <p className="text-xs text-slate-500">80G Tax Deductible Donation Receipt</p>
                        </div>
                        <p className="text-xl font-bold text-primary-600">Verified Receipt</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                            <p className="font-bold">Donor Name:</p>
                            <p>{historicalReceipt?.donorName || donorName}</p>
                        </div>
                        <div>
                            <p className="font-bold">Email Address:</p>
                            <p>{historicalReceipt?.donorEmail || donorEmail}</p>
                        </div>
                        <div>
                            <p className="font-bold">Transaction ID:</p>
                            <p className="font-mono text-xs">{txnId}</p>
                        </div>
                        <div>
                            <p className="font-bold">Date of Donation:</p>
                            <p>{txnDate}</p>
                        </div>
                        <div className="col-span-2">
                            <p className="font-bold">Fundraiser Cause:</p>
                            <p>{historicalReceipt?.campaignTitle || campaignObj?.title || 'HopeFund Crowdfunding'}</p>
                        </div>
                    </div>
                    <div className="border-t border-b py-4 flex justify-between items-center text-lg font-black bg-slate-50 px-4">
                        <span>Contribution Amount:</span>
                        <span>₹{parseFloat(historicalReceipt?.amount || amount).toLocaleString()}</span>
                    </div>
                    <p className="text-[10px] text-slate-500 text-center leading-relaxed">
                        This is an electronically generated receipt verified by HopeFund under section 80G of the Income Tax Act. 50% exemption is applicable on contributions towards certified causes.
                    </p>
                </div>

                {/* Main Screen (hidden during print) */}
                <div className="print:hidden">
                    {/* Back Button */}
                    {step < 3 && (
                        <button
                            onClick={() => {
                                if (step === 2) handleBackToMethods();
                                else navigateTo('donate', { id: campaignId });
                            }}
                            className="inline-flex items-center gap-1.5 text-slate-500 hover:text-slate-900 font-bold text-xs transition-colors mb-6 cursor-pointer"
                        >
                            <ArrowLeft size={16} /> {step === 2 ? 'Back to payment methods' : 'Back to amount'}
                        </button>
                    )}

                    <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden min-h-[500px] flex flex-col justify-between">
                        
                        {/* Header */}
                        <div className="bg-slate-950 text-white p-6 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="bg-primary-600 p-1.5 rounded-lg text-white">
                                    <Heart size={20} fill="currentColor" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">HopeFund Security Shield</p>
                                    <h3 className="text-sm font-bold truncate max-w-[320px]">
                                        ₹{(historicalReceipt?.amount || amount).toLocaleString()} for {historicalReceipt?.campaignTitle || campaignObj?.title || 'HopeFund'}
                                    </h3>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 p-8 flex flex-col justify-center">
                            <AnimatePresence mode="wait">
                                
                                {/* Step 1: Selection */}
                                {step === 1 && (
                                    <motion.div
                                        key="step1"
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 10 }}
                                        className="space-y-6"
                                    >
                                        <h4 className="font-extrabold text-slate-900 text-lg mb-2">Select Your Payment Channel</h4>

                                        <div className="grid gap-4">
                                            {[
                                                { id: 'upi', title: 'UPI (QR Code Scan)', desc: 'Scan using GPay, PhonePe, Paytm or BHIM', icon: <Smartphone size={22} />, badge: 'Instant' },
                                                { id: 'card', title: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay, Maestro accepted', icon: <CreditCard size={22} /> },
                                                { id: 'netbanking', title: 'Netbanking', desc: 'Secure payment via all major Indian banks', icon: <Landmark size={22} /> }
                                            ].map(opt => (
                                                <button
                                                    key={opt.id}
                                                    onClick={() => handleMethodSelect(opt.id)}
                                                    className="flex items-center justify-between p-5 rounded-2xl border-2 border-slate-100 hover:border-primary-600 hover:bg-primary-50/20 text-left transition-all group cursor-pointer"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className="bg-slate-50 group-hover:bg-white group-hover:text-primary-600 p-3.5 rounded-xl border border-slate-200 text-slate-500 transition-colors">
                                                            {opt.icon}
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-slate-900 flex items-center gap-2 text-sm sm:text-base">
                                                                {opt.title}
                                                                {opt.badge && <span className="bg-secondary-100 text-secondary-700 text-[8px] font-black tracking-widest px-2 py-0.5 rounded-full border border-secondary-200">{opt.badge}</span>}
                                                            </div>
                                                            <p className="text-xs text-slate-500 mt-1 font-medium">{opt.desc}</p>
                                                        </div>
                                                    </div>
                                                </button>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {/* Step 2: Form */}
                                {step === 2 && (
                                    <motion.div
                                        key="step2"
                                        initial={{ opacity: 0, x: 10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -10 }}
                                        className="space-y-6"
                                    >
                                        <h4 className="font-extrabold text-slate-900 text-lg flex items-center gap-1.5 uppercase tracking-wide text-xs">
                                            {paymentMethod === 'upi' ? 'Scan & Pay (BHIM UPI)' : paymentMethod === 'card' ? 'Secure Card Payment' : 'Netbanking'}
                                        </h4>

                                        {/* UPI form */}
                                        {paymentMethod === 'upi' && (
                                            <div className="text-center space-y-6 py-4">
                                                <div className="relative inline-block bg-slate-50 p-6 rounded-3xl border-2 border-dashed border-slate-200 group">
                                                    <img
                                                        src={`https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=upi://pay?pa=hopefund@upi&pn=HopeFund&am=${amount}&cu=INR`}
                                                        alt="UPI QR Code"
                                                        className="w-44 h-44 mx-auto"
                                                    />
                                                    <div
                                                        onClick={() => handleFinalPayment()}
                                                        className="absolute inset-0 bg-white/95 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center rounded-3xl transition-opacity cursor-pointer border border-primary-100"
                                                    >
                                                        <CheckCircle2 className="text-primary-600 mb-2" size={32} />
                                                        <span className="font-black text-sm text-slate-900">Simulate Scan</span>
                                                        <span className="text-[10px] text-slate-400 font-bold mt-1">Approve Payment</span>
                                                    </div>
                                                </div>

                                                <div className="space-y-1 max-w-sm mx-auto">
                                                    <p className="font-bold text-slate-800 text-sm">Scan QR Code using Google Pay, PhonePe or BHIM</p>
                                                    <p className="text-xs text-slate-500 leading-normal">Your payment is monitored live. Once you authorize it in your app, this screen will instantly refresh.</p>
                                                </div>
                                            </div>
                                        )}

                                        {/* Card form */}
                                        {paymentMethod === 'card' && (
                                            <div>
                                                {!otpStep ? (
                                                    <div className="space-y-4">
                                                        <input
                                                            required
                                                            type="text"
                                                            placeholder="Card Number"
                                                            value={cardNumber}
                                                            onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                                                            maxLength={19}
                                                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-500 font-medium"
                                                        />
                                                        <div className="grid grid-cols-2 gap-4">
                                                            <input
                                                                required
                                                                type="text"
                                                                placeholder="MM / YY"
                                                                value={cardExpiry}
                                                                onChange={(e) => setCardExpiry(e.target.value)}
                                                                maxLength={5}
                                                                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-500 font-medium"
                                                            />
                                                            <input
                                                                required
                                                                type="password"
                                                                placeholder="CVV"
                                                                value={cardCvv}
                                                                onChange={(e) => setCardCvv(e.target.value)}
                                                                maxLength={3}
                                                                className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-500 font-medium"
                                                            />
                                                        </div>
                                                        <input
                                                            required
                                                            type="text"
                                                            placeholder="Card Holder Name"
                                                            value={cardName}
                                                            onChange={(e) => setCardName(e.target.value)}
                                                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-sm outline-none focus:border-primary-500 font-medium"
                                                        />
                                                        <button
                                                            onClick={handleFinalPayment}
                                                            disabled={isProcessing || !cardNumber || !cardExpiry || !cardCvv}
                                                            className="w-full bg-primary-600 text-white font-bold py-3.5 rounded-xl hover:bg-primary-700 transition-colors cursor-pointer disabled:opacity-50 mt-4"
                                                        >
                                                            {isProcessing ? 'Connecting Gateway...' : `Proceed to Pay ₹${amount}`}
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <div className="space-y-4 text-center max-w-sm mx-auto">
                                                        <SecureIcon size={32} className="mx-auto text-primary-500 mb-2" />
                                                        <h5 className="font-bold text-slate-800 text-sm">Verify One-Time Password</h5>
                                                        <p className="text-xs text-slate-500 leading-normal">Enter the 6-digit OTP code sent to your bank registered mobile number.</p>
                                                        <input
                                                            type="text"
                                                            placeholder="Enter OTP (e.g. 123456)"
                                                            maxLength={6}
                                                            value={otpCode}
                                                            onChange={(e) => setOtpCode(e.target.value)}
                                                            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl text-center text-sm font-bold tracking-widest outline-none focus:border-primary-500"
                                                        />
                                                        <button
                                                            onClick={completeTransaction}
                                                            disabled={otpCode.length !== 6}
                                                            className="w-full bg-slate-900 text-white font-bold py-3 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer disabled:opacity-50 mt-2"
                                                        >
                                                            Authorize Transaction
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        )}

                                        {/* Netbanking form */}
                                        {paymentMethod === 'netbanking' && (
                                            <div className="space-y-4">
                                                <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">Choose bank:</p>
                                                <div className="grid grid-cols-2 gap-3">
                                                    {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'Others'].map(bank => (
                                                        <button
                                                            key={bank}
                                                            onClick={handleFinalPayment}
                                                            className="p-4 rounded-xl border border-slate-200 text-center font-bold text-slate-700 hover:border-primary-600 hover:bg-primary-50/10 transition-all cursor-pointer text-xs"
                                                        >
                                                            {bank} Bank
                                                        </button>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </motion.div>
                                )}

                                {/* Step 3: Success Receipt */}
                                {step === 3 && (
                                    <motion.div
                                        key="step3"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="text-center space-y-8 relative overflow-hidden"
                                    >
                                        {/* CSS confetti fallback rendering */}
                                        <div className="absolute inset-0 pointer-events-none">
                                            {particles.map(p => (
                                                <div
                                                    key={p.id}
                                                    className="absolute rounded-full"
                                                    style={{
                                                        left: `${p.x}%`,
                                                        top: `${p.y}%`,
                                                        width: `${p.size}px`,
                                                        height: `${p.size}px`,
                                                        backgroundColor: p.color,
                                                        transform: `rotate(${p.rotate}deg)`,
                                                        animation: `fall ${p.duration}s linear infinite`,
                                                        animationDelay: `${p.delay}s`
                                                    }}
                                                />
                                            ))}
                                            <style dangerouslySetInnerHTML={{__html: `
                                                @keyframes fall {
                                                    0% { top: -20px; transform: rotate(0deg); opacity: 1; }
                                                    100% { top: 110%; transform: rotate(360deg); opacity: 0; }
                                                }
                                            `}} />
                                        </div>

                                        <div className="w-20 h-20 bg-secondary-100 text-secondary-600 rounded-full flex items-center justify-center mx-auto shadow-inner shadow-secondary-200">
                                            <CheckCircle2 size={44} />
                                        </div>

                                        <div className="space-y-2">
                                            <h3 className="text-2xl font-black text-slate-900 leading-none">Donation Completed!</h3>
                                            <p className="text-sm text-slate-500 font-medium">Thank you for your generosity. A tax receipt has been generated.</p>
                                        </div>

                                        {/* Invoice Card */}
                                        <div className="bg-slate-50 border border-slate-200/60 rounded-3xl p-6 text-left space-y-4 max-w-md mx-auto">
                                            <div className="flex justify-between items-center pb-3 border-b border-slate-200/80">
                                                <div>
                                                    <h5 className="font-extrabold text-slate-800 text-sm">Receipt Summary</h5>
                                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">Section 80G Compliant</p>
                                                </div>
                                                <span className="bg-primary-50 border border-primary-200 text-primary-700 text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded">
                                                    INR Verified
                                                </span>
                                            </div>

                                            <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-slate-600">
                                                <div>
                                                    <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider mb-0.5">Donor Name</span>
                                                    <span className="text-slate-800">{historicalReceipt?.donorName || donorName}</span>
                                                </div>
                                                <div>
                                                    <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider mb-0.5">Transaction Date</span>
                                                    <span className="text-slate-800">{txnDate}</span>
                                                </div>
                                                <div className="col-span-2">
                                                    <span className="text-[10px] text-slate-400 block font-bold uppercase tracking-wider mb-0.5">Transaction ID</span>
                                                    <span className="font-mono text-slate-700 text-[11px] block">{txnId}</span>
                                                </div>
                                            </div>

                                            <div className="bg-slate-200/50 p-3.5 rounded-xl flex justify-between items-center font-extrabold text-slate-900 text-sm">
                                                <span>Total Contributed:</span>
                                                <span>₹{parseFloat(historicalReceipt?.amount || amount).toLocaleString()}</span>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex gap-4 max-w-sm mx-auto">
                                            <button
                                                onClick={handlePrint}
                                                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors border border-slate-200 cursor-pointer"
                                            >
                                                <Printer size={15} /> Print Receipt
                                            </button>
                                            <button
                                                onClick={() => navigateTo('home')}
                                                className="flex-1 bg-slate-900 hover:bg-slate-850 text-white font-bold py-3 px-4 rounded-xl text-xs transition-colors cursor-pointer"
                                            >
                                                Return Home
                                            </button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Gateway Secure Footer */}
                        <div className="bg-slate-50 border-t border-slate-100 p-4 flex items-center justify-center gap-6">
                            <div className="flex items-center gap-1 text-[9px] font-bold text-slate-400">
                                <SecureIcon size={12} className="text-secondary-500" /> Secure SSL Encryption
                            </div>
                            <div className="h-3.5 w-px bg-slate-200"></div>
                            <span className="text-[9px] text-slate-400 font-bold">HopeFund Payments Team</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaymentPage;
