import React, { useState, useEffect } from 'react';
import { SessionConfig, GatewayType, Product } from '../types';
import AIAssistant from './AIAssistant';
import { Save, Plus, Trash2, Code, Eye, RefreshCw, Settings, CreditCard, ShoppingCart, Globe, Copy, Check } from 'lucide-react';
import { generateProductDescription } from '../services/geminiService';
import { Link } from 'react-router-dom';

// -- Helper Component: Code Block with Copy --
const CodeBlock = ({ language, code }: { language: string, code: string }) => {
    const [copied, setCopied] = useState(false);
    
    const handleCopy = () => {
        navigator.clipboard.writeText(code);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative group">
            <div className="absolute right-2 top-2 z-10">
                <button 
                    onClick={handleCopy}
                    className="p-1.5 rounded-md bg-white/10 text-gray-400 hover:text-white hover:bg-white/20 transition-all"
                >
                    {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                </button>
            </div>
            <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800">
                <div className="flex items-center gap-2 px-4 py-2 bg-gray-800/50 border-b border-gray-800 text-xs text-gray-400 uppercase font-semibold">
                    <span>{language}</span>
                </div>
                <div className="p-4 overflow-x-auto">
                    <pre className="text-sm font-mono text-gray-300 leading-relaxed whitespace-pre">
                        {code}
                    </pre>
                </div>
            </div>
        </div>
    );
}

// -- Preview Component --
const CheckoutPreview: React.FC<{ config: SessionConfig }> = ({ config }) => {
    const total = config.products.reduce((acc, p) => acc + (p.price * p.quantity), 0);
    const taxAmount = config.collectTax ? total * (config.taxRate / 100) : 0;
    const finalTotal = total + taxAmount;

    return (
        <div className="bg-gray-100/50 p-8 h-full flex items-center justify-center overflow-auto border-l border-gray-200">
            <div className="w-full max-w-sm bg-white rounded-xl shadow-2xl shadow-indigo-100 overflow-hidden flex flex-col min-h-[600px] border border-gray-100">
                {/* Header */}
                <div className="p-6 text-white transition-colors duration-300" style={{ backgroundColor: config.brandColor }}>
                    <div className="flex items-center gap-3">
                         {config.logoUrl ? (
                            <img src={config.logoUrl} alt="Logo" className="w-8 h-8 rounded bg-white/20" />
                         ) : (
                            <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center font-bold text-lg backdrop-blur-sm">
                                {config.name.substring(0, 1)}
                            </div>
                         )}
                         <div>
                            <h2 className="font-bold text-base">{config.name}</h2>
                            <p className="text-xs text-white/80 font-medium">Secure Checkout</p>
                         </div>
                    </div>
                </div>

                {/* Products */}
                <div className="p-6 border-b border-gray-100 space-y-4 flex-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">Cart ({config.products.length})</p>
                    {config.products.length === 0 && (
                        <div className="text-center py-8 text-gray-400 border-2 border-dashed border-gray-100 rounded-lg">
                            Empty Cart
                        </div>
                    )}
                    <div className="space-y-4">
                        {config.products.map(product => (
                            <div key={product.id} className="flex gap-3">
                                <div className="w-12 h-12 bg-gray-100 rounded-md flex items-center justify-center text-gray-300">
                                    <ShoppingCart className="w-5 h-5" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <p className="font-medium text-sm text-gray-900 truncate pr-2">{product.name}</p>
                                        <p className="font-semibold text-sm text-gray-900">
                                            {config.currency} {(product.price * product.quantity).toFixed(2)}
                                        </p>
                                    </div>
                                    <p className="text-xs text-gray-500 line-clamp-1">{product.description || 'No description'}</p>
                                    <p className="text-xs text-gray-400 mt-1">Qty: {product.quantity}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Calculations */}
                <div className="px-6 py-4 bg-gray-50/50 space-y-2 text-sm">
                    <div className="flex justify-between text-gray-600">
                        <span>Subtotal</span>
                        <span>{config.currency} {total.toFixed(2)}</span>
                    </div>
                    {config.collectTax && (
                        <div className="flex justify-between text-gray-600">
                            <span>Tax ({config.taxRate}%)</span>
                            <span>{config.currency} {taxAmount.toFixed(2)}</span>
                        </div>
                    )}
                    <div className="flex justify-between font-bold text-gray-900 pt-2 border-t border-gray-200 mt-2 text-base">
                        <span>Total</span>
                        <span>{config.currency} {finalTotal.toFixed(2)}</span>
                    </div>
                </div>

                {/* Footer Pay Button */}
                <div className="p-6 pt-2 bg-white">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Pay With</p>
                    <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
                        {config.gateways.map(g => (
                            <div key={g} className="px-3 py-1.5 rounded border border-gray-200 bg-gray-50 text-xs font-semibold text-gray-600 whitespace-nowrap">
                                {g}
                            </div>
                        ))}
                         {config.gateways.length === 0 && <span className="text-xs text-red-500">Select a gateway</span>}
                    </div>

                    <button 
                        className="w-full py-3.5 rounded-xl font-bold text-white transition-all hover:opacity-90 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0 text-sm"
                        style={{ backgroundColor: config.brandColor, boxShadow: `0 10px 15px -3px ${config.brandColor}40` }}
                    >
                        Pay {config.currency} {finalTotal.toFixed(2)}
                    </button>
                    <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-gray-400 uppercase font-semibold tracking-wider">
                        <Code className="w-3 h-3" />
                        <span>Powered by UniCheckout</span>
                    </div>
                </div>
            </div>
        </div>
    );
};


const SessionBuilder: React.FC = () => {
    const [config, setConfig] = useState<SessionConfig>({
        id: 'sess_' + Math.random().toString(36).substr(2, 9),
        name: 'SaaS Enterprise Plan',
        products: [
            { id: '1', name: 'Enterprise License', price: 299.00, currency: 'USD', description: 'Yearly license for 5 seats.', quantity: 1 }
        ],
        currency: 'USD',
        gateways: [GatewayType.STRIPE],
        requireShipping: false,
        requirePhone: false,
        collectTax: false,
        taxRate: 0,
        brandColor: '#4F46E5',
        successUrl: 'https://myapp.com/success',
        cancelUrl: 'https://myapp.com/cancel',
        webhookUrl: 'https://api.myapp.com/webhooks/checkout'
    });

    const [activeTab, setActiveTab] = useState<'general' | 'products' | 'payment' | 'developer'>('general');

    const handleUpdateProduct = (id: string, field: keyof Product, value: any) => {
        setConfig(prev => ({
            ...prev,
            products: prev.products.map(p => p.id === id ? { ...p, [field]: value } : p)
        }));
    };

    const generateDescription = async (id: string) => {
        const product = config.products.find(p => p.id === id);
        if(!product) return;
        const desc = await generateProductDescription(product.name);
        handleUpdateProduct(id, 'description', desc);
    };

    const addProduct = () => {
        setConfig(prev => ({
            ...prev,
            products: [...prev.products, { id: Date.now().toString(), name: 'New Item', price: 10.00, currency: prev.currency, description: '', quantity: 1 }]
        }));
    };

    const removeProduct = (id: string) => {
        setConfig(prev => ({
            ...prev,
            products: prev.products.filter(p => p.id !== id)
        }));
    };

    const toggleGateway = (gateway: GatewayType) => {
        setConfig(prev => {
            const exists = prev.gateways.includes(gateway);
            return {
                ...prev,
                gateways: exists ? prev.gateways.filter(g => g !== gateway) : [...prev.gateways, gateway]
            };
        });
    };

    const handleAIApply = (fix: Partial<SessionConfig>) => {
        setConfig(prev => ({ ...prev, ...fix }));
    };

    const phpCode = `
use UniCheckout\\Client;

$session = Client::create([
    'name' => '${config.name}',
    'currency' => '${config.currency}',
    'success_url' => '${config.successUrl}',
    'cancel_url' => '${config.cancelUrl}',
    'line_items' => ${JSON.stringify(config.products.map(p => ({
        name: p.name,
        amount: p.price * 100, // in cents
        quantity: p.quantity,
        description: p.description
    })), null, 4)},
    'mode' => 'payment',
    'options' => [
        'collect_shipping' => ${config.requireShipping},
        'collect_phone' => ${config.requirePhone},
        'gateways' => ${JSON.stringify(config.gateways)},
        'tax_rate' => ${config.collectTax ? config.taxRate : 'null'}
    ]
]);

return redirect($session->url);`;

    const nodeCode = `
import { UniCheckout } from 'unicheckout-node';

const session = await UniCheckout.sessions.create({
  name: '${config.name}',
  currency: '${config.currency}',
  success_url: '${config.successUrl}',
  cancel_url: '${config.cancelUrl}',
  line_items: ${JSON.stringify(config.products.map(p => ({
    name: p.name,
    amount: p.price * 100,
    quantity: p.quantity
  })), null, 2)},
  options: {
    collect_shipping: ${config.requireShipping},
    collect_phone: ${config.requirePhone},
    gateways: ${JSON.stringify(config.gateways)},
  }
});

res.redirect(session.url);`;

    return (
        <div className="flex h-full bg-white">
            {/* Builder Area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Top Bar */}
                <div className="px-8 py-5 border-b border-gray-200 flex justify-between items-center bg-white z-10">
                    <div>
                        <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                           Create Session <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-xs font-normal">ID: {config.id}</span>
                        </h1>
                    </div>
                    <div className="flex gap-3">
                         <Link to={`/checkout/${config.id}`} state={{ config }} target="_blank" className="flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-semibold hover:bg-indigo-100 transition-colors">
                            <Eye className="w-4 h-4" /> Preview Live
                        </Link>
                        <button className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg text-sm font-semibold hover:bg-gray-800 transition-colors shadow-lg shadow-gray-200">
                            <Save className="w-4 h-4" /> Save Session
                        </button>
                    </div>
                </div>

                {/* Navigation Tabs */}
                <div className="px-8 border-b border-gray-200 flex gap-6 bg-white">
                    <button 
                        onClick={() => setActiveTab('general')}
                        className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'general' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        <Settings className="w-4 h-4" /> General
                    </button>
                    <button 
                        onClick={() => setActiveTab('products')}
                        className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'products' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        <ShoppingCart className="w-4 h-4" /> Products <span className="bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded-full text-xs">{config.products.length}</span>
                    </button>
                    <button 
                        onClick={() => setActiveTab('payment')}
                        className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'payment' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        <CreditCard className="w-4 h-4" /> Payments
                    </button>
                    <button 
                        onClick={() => setActiveTab('developer')}
                        className={`py-4 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === 'developer' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
                    >
                        <Code className="w-4 h-4" /> API & Hooks
                    </button>
                </div>

                {/* Content Area */}
                <div className="flex-1 overflow-y-auto p-8 bg-gray-50/30">
                    <div className="max-w-3xl">
                    {activeTab === 'general' && (
                        <div className="space-y-6">
                             <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                <h3 className="text-base font-semibold text-gray-900 mb-4">Branding</h3>
                                <div className="grid grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Session Name</label>
                                        <input 
                                            type="text" 
                                            value={config.name}
                                            onChange={(e) => setConfig({...config, name: e.target.value})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" 
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Brand Color</label>
                                        <div className="flex gap-2">
                                            <div className="relative">
                                                <input 
                                                    type="color" 
                                                    value={config.brandColor}
                                                    onChange={(e) => setConfig({...config, brandColor: e.target.value})}
                                                    className="w-10 h-10 p-0.5 rounded border border-gray-300 cursor-pointer overflow-hidden" 
                                                />
                                            </div>
                                            <input 
                                                type="text" 
                                                value={config.brandColor}
                                                onChange={(e) => setConfig({...config, brandColor: e.target.value})}
                                                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 font-mono text-sm" 
                                            />
                                        </div>
                                    </div>
                                    <div className="col-span-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Logo URL (Optional)</label>
                                        <input 
                                            type="text" 
                                            placeholder="https://..."
                                            value={config.logoUrl || ''}
                                            onChange={(e) => setConfig({...config, logoUrl: e.target.value})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500" 
                                        />
                                    </div>
                                </div>
                             </div>

                             <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                <h3 className="text-base font-semibold text-gray-900 mb-4">Customer Data Collection</h3>
                                <div className="space-y-4">
                                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                                        <input 
                                            type="checkbox" 
                                            checked={config.requireShipping} 
                                            onChange={(e) => setConfig({...config, requireShipping: e.target.checked})}
                                            className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300" 
                                        />
                                        <div>
                                            <span className="block text-sm font-medium text-gray-900">Collect Shipping Address</span>
                                            <span className="block text-xs text-gray-500">Required for physical goods delivery.</span>
                                        </div>
                                    </label>
                                    <label className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                                        <input 
                                            type="checkbox" 
                                            checked={config.requirePhone} 
                                            onChange={(e) => setConfig({...config, requirePhone: e.target.checked})}
                                            className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-gray-300" 
                                        />
                                        <div>
                                            <span className="block text-sm font-medium text-gray-900">Collect Phone Number</span>
                                            <span className="block text-xs text-gray-500">Recommended for Razorpay and Shipping updates.</span>
                                        </div>
                                    </label>
                                </div>
                             </div>
                        </div>
                    )}

                    {activeTab === 'products' && (
                         <div className="space-y-6">
                            <div className="flex justify-between items-center">
                                <p className="text-sm text-gray-600">Manage line items for this checkout session.</p>
                                <button onClick={addProduct} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 flex items-center gap-2 shadow-sm">
                                    <Plus className="w-4 h-4" /> Add Product
                                </button>
                            </div>

                            {config.products.map((p, idx) => (
                                 <div key={p.id} className="bg-white p-5 border border-gray-200 rounded-xl shadow-sm transition-all hover:border-indigo-200 hover:shadow-md">
                                     <div className="grid grid-cols-12 gap-5 items-start">
                                         <div className="col-span-5">
                                             <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">Product Name</label>
                                             <input 
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm font-medium" 
                                                value={p.name}
                                                onChange={(e) => handleUpdateProduct(p.id, 'name', e.target.value)}
                                                placeholder="e.g. SaaS Plan"
                                             />
                                         </div>
                                         <div className="col-span-3">
                                             <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">Price</label>
                                             <div className="relative">
                                                 <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm">{config.currency}</span>
                                                 <input 
                                                    type="number" 
                                                    className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg text-sm" 
                                                    value={p.price}
                                                    onChange={(e) => handleUpdateProduct(p.id, 'price', parseFloat(e.target.value))}
                                                 />
                                             </div>
                                         </div>
                                         <div className="col-span-2">
                                              <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 block">Qty</label>
                                              <input 
                                                type="number" 
                                                min="1"
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm" 
                                                value={p.quantity}
                                                onChange={(e) => handleUpdateProduct(p.id, 'quantity', parseInt(e.target.value))}
                                             />
                                         </div>
                                         <div className="col-span-2 pt-6 flex justify-end">
                                            <button 
                                                onClick={() => removeProduct(p.id)}
                                                className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                            >
                                                <Trash2 className="w-5 h-5" />
                                            </button>
                                         </div>
                                         <div className="col-span-12">
                                             <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1 flex justify-between">
                                                <span>Description</span>
                                                <button 
                                                    onClick={() => generateDescription(p.id)}
                                                    className="text-indigo-600 hover:text-indigo-700 flex items-center gap-1 text-[10px] font-bold tracking-wider"
                                                >
                                                    <RefreshCw className="w-3 h-3" /> AI GENERATE
                                                </button>
                                             </label>
                                             <textarea 
                                                rows={2}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500" 
                                                value={p.description}
                                                onChange={(e) => handleUpdateProduct(p.id, 'description', e.target.value)}
                                                placeholder="Enter a brief product description..."
                                             />
                                         </div>
                                     </div>
                                 </div>
                             ))}
                         </div>
                    )}

                    {activeTab === 'payment' && (
                        <div className="space-y-6">
                            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                <h3 className="text-base font-semibold text-gray-900 mb-4">Payment Methods</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    {Object.values(GatewayType).map(g => (
                                        <button
                                            key={g}
                                            onClick={() => toggleGateway(g)}
                                            className={`flex items-center gap-3 p-4 rounded-xl border text-left transition-all relative overflow-hidden ${
                                                config.gateways.includes(g) 
                                                ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-500 shadow-sm' 
                                                : 'bg-white border-gray-200 hover:border-gray-300'
                                            }`}
                                        >
                                            <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${config.gateways.includes(g) ? 'border-indigo-600 bg-indigo-600' : 'border-gray-400'}`}>
                                                {config.gateways.includes(g) && <Check className="w-3 h-3 text-white" />}
                                            </div>
                                            <div>
                                                <span className={`block font-semibold ${config.gateways.includes(g) ? 'text-indigo-900' : 'text-gray-700'}`}>
                                                    {g.charAt(0) + g.slice(1).toLowerCase()}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    {g === GatewayType.COD ? 'Manual processing' : 'Credit Card & more'}
                                                </span>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                <h3 className="text-base font-semibold text-gray-900 mb-4">Tax Configuration</h3>
                                <div className="flex items-center gap-4 mb-4">
                                     <label className="flex items-center gap-2 cursor-pointer">
                                        <div className={`w-11 h-6 bg-gray-200 rounded-full relative transition-colors ${config.collectTax ? 'bg-indigo-600' : ''}`}>
                                            <input type="checkbox" className="sr-only" checked={config.collectTax} onChange={(e) => setConfig({...config, collectTax: e.target.checked})} />
                                            <div className={`absolute top-1 left-1 bg-white w-4 h-4 rounded-full transition-transform ${config.collectTax ? 'translate-x-5' : ''}`}></div>
                                        </div>
                                        <span className="text-sm font-medium text-gray-700">Enable Tax Calculation</span>
                                    </label>
                                </div>
                                {config.collectTax && (
                                    <div className="animate-in fade-in slide-in-from-top-2">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Global Tax Rate (%)</label>
                                        <input 
                                            type="number" 
                                            value={config.taxRate}
                                            onChange={(e) => setConfig({...config, taxRate: parseFloat(e.target.value)})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 max-w-xs"
                                        />
                                        <p className="text-xs text-gray-500 mt-2">Applies to all products. Advanced tax rules available in Pro plan.</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'developer' && (
                         <div className="space-y-6">
                            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                                <h3 className="text-base font-semibold text-gray-900 mb-4 flex items-center gap-2">
                                    <Globe className="w-4 h-4 text-gray-400" /> Redirects & Webhooks
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Success URL</label>
                                        <input 
                                            type="text" 
                                            value={config.successUrl || ''}
                                            onChange={(e) => setConfig({...config, successUrl: e.target.value})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-xs" 
                                            placeholder="https://..."
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Cancel URL</label>
                                        <input 
                                            type="text" 
                                            value={config.cancelUrl || ''}
                                            onChange={(e) => setConfig({...config, cancelUrl: e.target.value})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-xs" 
                                            placeholder="https://..."
                                        />
                                    </div>
                                    <div className="pt-4 border-t border-gray-100">
                                        <label className="block text-sm font-medium text-gray-700 mb-1">Webhook Endpoint</label>
                                        <input 
                                            type="text" 
                                            value={config.webhookUrl || ''}
                                            onChange={(e) => setConfig({...config, webhookUrl: e.target.value})}
                                            className="w-full px-3 py-2 border border-gray-300 rounded-lg font-mono text-xs" 
                                            placeholder="https://api.yoursite.com/webhooks"
                                        />
                                        <p className="text-xs text-gray-500 mt-1">We'll send POST requests here when payments succeed or fail.</p>
                                    </div>
                                </div>
                            </div>
                            
                            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wide mt-8 mb-4">Integration Snippets</h3>
                            <div className="space-y-6">
                                <div>
                                    <p className="text-sm font-medium text-gray-700 mb-2">Laravel / PHP</p>
                                    <CodeBlock language="php" code={phpCode} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-gray-700 mb-2">Node.js</p>
                                    <CodeBlock language="typescript" code={nodeCode} />
                                </div>
                            </div>
                         </div>
                    )}
                    </div>
                </div>
            </div>

            {/* Preview Area (Hidden on small screens) */}
            <div className="w-[420px] hidden xl:block relative z-0">
                 <CheckoutPreview config={config} />
            </div>

            {/* AI Assistant Sidebar */}
            <AIAssistant config={config} onApplyFix={handleAIApply} />
        </div>
    );
};

export default SessionBuilder;
