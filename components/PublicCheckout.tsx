import React, { useState } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { ShoppingBag, Lock, CreditCard, Truck, Check, Wallet, Banknote, ShieldCheck } from 'lucide-react';
import { SessionConfig, GatewayType } from '../types';

const PublicCheckout: React.FC = () => {
    const { id } = useParams();
    const location = useLocation();
    
    // In a real app, we'd fetch config by ID. Here we use state passed from Builder or defaults.
    const passedConfig = location.state?.config as SessionConfig;
    
    const config: SessionConfig = passedConfig || {
        id: 'demo',
        name: 'Demo Merchant',
        brandColor: '#4F46E5',
        products: [
            { id: '1', name: 'Demo Product', price: 99.00, currency: 'USD', description: 'Sample item', quantity: 1 }
        ],
        currency: 'USD',
        gateways: [GatewayType.STRIPE, GatewayType.PAYPAL],
        requireShipping: true,
        requirePhone: true,
        collectTax: true,
        taxRate: 10
    };

    const subtotal = config.products.reduce((acc, p) => acc + (p.price * p.quantity), 0);
    const taxAmount = config.collectTax ? subtotal * (config.taxRate / 100) : 0;
    const total = subtotal + taxAmount;

    const [step, setStep] = useState<'details' | 'processing' | 'success'>('details');
    const [selectedGateway, setSelectedGateway] = useState<GatewayType>(config.gateways[0] || GatewayType.STRIPE);
    
    const handlePay = () => {
        setStep('processing');
        // Simulate API call
        setTimeout(() => {
            setStep('success');
        }, 2000);
    };

    if (step === 'success') {
        return (
             <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 font-sans">
                <div className="bg-white p-10 rounded-3xl shadow-2xl max-w-md w-full text-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2" style={{ backgroundColor: config.brandColor }}></div>
                    <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Check className="w-10 h-10 text-green-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-3">Payment Successful!</h2>
                    <p className="text-gray-500 mb-8 leading-relaxed">
                        Thank you for your purchase from <span className="font-semibold text-gray-900">{config.name}</span>. A receipt has been sent to your email.
                    </p>
                    <div className="bg-gray-50 rounded-xl p-4 mb-8 text-left">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-500">Amount Paid</span>
                            <span className="font-bold text-gray-900">{config.currency} {total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500">Transaction ID</span>
                            <span className="font-mono text-gray-600">tx_{Math.random().toString(36).substr(2, 9)}</span>
                        </div>
                    </div>
                    <button className="w-full py-4 rounded-xl text-white font-bold shadow-lg transition-transform hover:-translate-y-1" style={{ backgroundColor: config.brandColor }}>
                        Return to Merchant
                    </button>
                </div>
             </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 flex md:flex-row flex-col font-sans text-gray-900">
            {/* Left Column: Order Summary */}
            <div className="w-full md:w-1/2 p-8 md:p-12 lg:p-20 bg-white md:bg-gray-50 flex flex-col justify-center order-2 md:order-1 border-r border-gray-200">
                <div className="max-w-md mx-auto w-full">
                    <div className="flex items-center gap-3 mb-12">
                         {config.logoUrl ? (
                            <img src={config.logoUrl} className="w-10 h-10 rounded-lg" />
                         ) : (
                            <div className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-bold" style={{ backgroundColor: config.brandColor }}>
                                <ShoppingBag className="w-5 h-5" />
                            </div>
                         )}
                        <span className="font-bold text-xl tracking-tight">{config.name}</span>
                    </div>

                    <div className="space-y-8">
                        <div>
                            <p className="text-sm font-medium text-gray-500 mb-2">Total amount due</p>
                            <h1 className="text-5xl font-extrabold text-gray-900 tracking-tight">{config.currency} {total.toFixed(2)}</h1>
                        </div>

                        <div className="space-y-6">
                             {config.products.map(p => (
                                <div key={p.id} className="flex gap-4 py-4 border-t border-gray-200/60">
                                    <div className="w-16 h-16 bg-white border border-gray-200 rounded-lg flex items-center justify-center p-2">
                                         {/* Placeholder image logic */}
                                         <ShoppingBag className="text-gray-300 w-6 h-6" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex justify-between items-start">
                                            <p className="font-bold text-gray-900">{p.name}</p>
                                            <p className="font-bold text-gray-900">{config.currency} {(p.price * p.quantity).toFixed(2)}</p>
                                        </div>
                                        <p className="text-sm text-gray-500 mt-1">{p.description}</p>
                                        <p className="text-xs text-gray-400 mt-1 font-medium">Qty: {p.quantity}</p>
                                    </div>
                                </div>
                             ))}
                        </div>
                        
                        <div className="pt-6 border-t border-gray-200 space-y-3">
                            <div className="flex justify-between text-gray-600">
                                <span>Subtotal</span>
                                <span>{config.currency} {subtotal.toFixed(2)}</span>
                            </div>
                            {config.collectTax && (
                                <div className="flex justify-between text-gray-600">
                                    <span>Tax ({config.taxRate}%)</span>
                                    <span>{config.currency} {taxAmount.toFixed(2)}</span>
                                </div>
                            )}
                            <div className="flex justify-between font-bold text-xl pt-4 border-t border-gray-200">
                                <span>Total</span>
                                <span>{config.currency} {total.toFixed(2)}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="mt-12 flex items-center gap-4 text-xs text-gray-400">
                        <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3" /> Secure Payment</span>
                        <span>•</span>
                        <span>Powered by UniCheckout</span>
                    </div>
                </div>
            </div>

            {/* Right Column: Payment Details */}
            <div className="w-full md:w-1/2 bg-white p-8 md:p-12 lg:p-20 order-1 md:order-2 flex flex-col justify-center">
                 <div className="max-w-md mx-auto w-full">
                    <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); handlePay(); }}>
                        
                        {/* Contact Info */}
                        <section>
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Contact Information</h2>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Email address</label>
                                    <input type="email" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-gray-50 focus:bg-white" placeholder="you@example.com" />
                                </div>
                                {config.requirePhone && (
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Phone Number</label>
                                        <input type="tel" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white" placeholder="+1 (555) 000-0000" />
                                    </div>
                                )}
                            </div>
                        </section>

                        {/* Shipping (Conditional) */}
                        {config.requireShipping && (
                            <section>
                                <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <Truck className="w-5 h-5 text-gray-400" /> Shipping Details
                                </h2>
                                <div className="space-y-4">
                                     <div>
                                        <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Full Name</label>
                                        <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Address</label>
                                        <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white" placeholder="123 Main St" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">City</label>
                                            <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white" />
                                        </div>
                                        <div>
                                            <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Postal Code</label>
                                            <input type="text" required className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 outline-none bg-gray-50 focus:bg-white" />
                                        </div>
                                    </div>
                                </div>
                            </section>
                        )}
                        
                        {/* Payment Method Selection */}
                        <section>
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Payment Method</h2>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                                {config.gateways.map(g => (
                                    <button
                                        key={g}
                                        type="button"
                                        onClick={() => setSelectedGateway(g)}
                                        className={`p-3 rounded-lg border flex flex-col items-center justify-center gap-2 transition-all ${
                                            selectedGateway === g 
                                            ? 'border-indigo-600 bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600' 
                                            : 'border-gray-200 hover:border-gray-300 text-gray-600'
                                        }`}
                                    >
                                        {g === GatewayType.STRIPE && <CreditCard className="w-6 h-6" />}
                                        {g === GatewayType.PAYPAL && <Wallet className="w-6 h-6" />}
                                        {g === GatewayType.RAZORPAY && <CreditCard className="w-6 h-6" />}
                                        {g === GatewayType.COD && <Banknote className="w-6 h-6" />}
                                        <span className="text-xs font-bold">{g === 'STRIPE' ? 'Card' : g}</span>
                                    </button>
                                ))}
                            </div>

                             {/* Dynamic Form based on Gateway */}
                             <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                                {selectedGateway === GatewayType.STRIPE && (
                                    <div className="space-y-4 animate-in fade-in">
                                         <div className="mb-3">
                                             <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Card Number</label>
                                             <div className="relative">
                                                 <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                                 <input type="text" placeholder="0000 0000 0000 0000" className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-indigo-500 outline-none bg-white" />
                                             </div>
                                         </div>
                                         <div className="grid grid-cols-2 gap-4">
                                             <div>
                                                 <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">Expiration</label>
                                                 <input type="text" placeholder="MM / YY" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-indigo-500 outline-none bg-white" />
                                             </div>
                                             <div>
                                                 <label className="block text-xs font-semibold text-gray-700 uppercase mb-1.5">CVC</label>
                                                 <input type="text" placeholder="123" className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-indigo-500 outline-none bg-white" />
                                             </div>
                                         </div>
                                    </div>
                                )}
                                {selectedGateway === GatewayType.PAYPAL && (
                                    <div className="text-center py-4 animate-in fade-in">
                                        <p className="text-sm text-gray-600 mb-4">You will be redirected to PayPal to complete your purchase securely.</p>
                                    </div>
                                )}
                                {selectedGateway === GatewayType.COD && (
                                    <div className="text-center py-4 animate-in fade-in">
                                        <p className="text-sm text-gray-600">Pay with cash upon delivery. Ensure you have the exact amount ready.</p>
                                    </div>
                                )}
                             </div>
                        </section>

                        <button 
                            type="submit"
                            disabled={step === 'processing'}
                            className="w-full py-4 rounded-xl font-bold text-white shadow-xl shadow-indigo-100 transition-all hover:opacity-90 hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            style={{ backgroundColor: config.brandColor }}
                        >
                            {step === 'processing' ? (
                                <span className="flex items-center gap-2">Processing Payment...</span>
                            ) : (
                                <>
                                    <Lock className="w-4 h-4" /> Pay {config.currency} {total.toFixed(2)}
                                </>
                            )}
                        </button>
                    </form>
                 </div>
            </div>
        </div>
    );
};

export default PublicCheckout;