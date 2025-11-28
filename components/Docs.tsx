import React from 'react';
import { BookOpen, Server, Globe, Shield, Code, Database, Zap, Check } from 'lucide-react';

const Docs: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 space-y-12">
      {/* Header */}
      <div className="border-b border-gray-200 pb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Developer Documentation</h1>
        <p className="text-lg text-gray-600 max-w-2xl">
          Complete reference for the UniCheckout API, Architecture, and Integration patterns.
        </p>
      </div>

      {/* Architecture Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                <Server className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">System Architecture</h2>
        </div>
        
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="space-y-3">
                    <h3 className="font-bold text-gray-900 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-blue-500" /> Frontend (Hosted)
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        React SPA hosted on edge networks (Vercel/Cloudflare). Responsible for rendering the checkout UI, validating user input, and securely transmitting payment tokens directly to gateways.
                    </p>
                </div>
                <div className="space-y-3">
                    <h3 className="font-bold text-gray-900 flex items-center gap-2">
                        <Database className="w-4 h-4 text-green-500" /> Backend API
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Laravel/Node.js cluster handling session creation, idempotency keys, webhook dispatching, and secure secret storage (Vault/AWS KMS).
                    </p>
                </div>
                <div className="space-y-3">
                    <h3 className="font-bold text-gray-900 flex items-center gap-2">
                        <Shield className="w-4 h-4 text-purple-500" /> Payment Routing
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Abstracted "Driver" pattern. The system normalizes gateway responses (Stripe, PayPal, Razorpay) into a unified `Transaction` object for your app.
                    </p>
                </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                <h4 className="font-bold text-gray-900 mb-4 text-sm uppercase tracking-wide">Flow Diagram</h4>
                <div className="flex flex-col md:flex-row items-center justify-between text-xs font-mono gap-4 text-center">
                    <div className="bg-white p-3 rounded border shadow-sm w-32">Your App (Server)</div>
                    <div className="text-gray-400">── POST /sessions ──&gt;</div>
                    <div className="bg-indigo-50 p-3 rounded border border-indigo-200 shadow-sm w-32 font-bold text-indigo-700">UniCheckout API</div>
                    <div className="text-gray-400">── Returns URL ──&gt;</div>
                    <div className="bg-white p-3 rounded border shadow-sm w-32">User Browser</div>
                    <div className="text-gray-400">── Pays ──&gt;</div>
                    <div className="bg-white p-3 rounded border shadow-sm w-32">Payment Gateway</div>
                </div>
            </div>
        </div>
      </section>

      {/* API Reference */}
      <section>
         <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-pink-100 rounded-lg text-pink-600">
                <Code className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">API Reference</h2>
        </div>

        <div className="space-y-6">
            <div className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center gap-3">
                    <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs font-bold font-mono">POST</span>
                    <code className="text-sm font-mono text-gray-700">/v1/sessions</code>
                </div>
                <div className="p-6 bg-white space-y-4">
                    <p className="text-gray-600 text-sm">Create a new checkout session. Returns a hosted URL.</p>
                    <div className="bg-gray-900 rounded-lg p-4">
<pre className="text-xs text-green-400 font-mono leading-relaxed overflow-x-auto">
{`curl -X POST https://api.unicheckout.com/v1/sessions \\
  -H "Authorization: Bearer sk_test_..." \\
  -d '{
    "success_url": "https://example.com/success",
    "line_items": [
      { "price": "price_123", "quantity": 1 }
    ],
    "mode": "payment"
  }'`}
</pre>
                    </div>
                </div>
            </div>

            <div className="border border-gray-200 rounded-xl overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center gap-3">
                    <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs font-bold font-mono">POST</span>
                    <code className="text-sm font-mono text-gray-700">/webhooks</code>
                </div>
                <div className="p-6 bg-white space-y-4">
                    <p className="text-gray-600 text-sm">Events sent to your configured endpoint.</p>
                    <ul className="list-disc pl-5 text-sm text-gray-600 space-y-1">
                        <li><code>checkout.session.completed</code> - Payment successful</li>
                        <li><code>checkout.session.expired</code> - User abandoned cart</li>
                        <li><code>payment_intent.failed</code> - Card declined</li>
                    </ul>
                </div>
            </div>
        </div>
      </section>

      {/* AI Features */}
      <section>
        <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                <Zap className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">AI Optimization Engine</h2>
        </div>
        <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-8 rounded-2xl border border-amber-100">
             <h3 className="font-bold text-gray-900 mb-2">How it works</h3>
             <p className="text-sm text-gray-700 mb-4">
                 Our internal Gemini-powered engine scans every session configuration before it goes live. It checks for:
             </p>
             <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                 <li className="flex items-center gap-2 bg-white p-3 rounded shadow-sm">
                    <Check className="w-4 h-4 text-green-500" /> Regional Payment Preferences
                 </li>
                 <li className="flex items-center gap-2 bg-white p-3 rounded shadow-sm">
                    <Check className="w-4 h-4 text-green-500" /> Fraud Risk Patterns
                 </li>
                 <li className="flex items-center gap-2 bg-white p-3 rounded shadow-sm">
                    <Check className="w-4 h-4 text-green-500" /> Missing Regulatory Fields (Tax/Phone)
                 </li>
                 <li className="flex items-center gap-2 bg-white p-3 rounded shadow-sm">
                    <Check className="w-4 h-4 text-green-500" /> UX Conversion Blockers
                 </li>
             </ul>
        </div>
      </section>
    </div>
  );
};

export default Docs;