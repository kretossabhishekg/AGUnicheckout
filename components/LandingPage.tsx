import React from 'react';
import { Link } from 'react-router-dom';
import { Code2, Zap, Globe, Shield, Check, ArrowRight, Terminal, Key, Settings, PlayCircle, Sparkles } from 'lucide-react';

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* Navigation */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 text-indigo-600">
            <Code2 className="w-8 h-8" />
            <span className="text-xl font-bold tracking-tight">UniCheckout</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-gray-900">How it Works</a>
            <a href="#features" className="text-sm font-medium text-gray-600 hover:text-gray-900">Features</a>
            <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900">Pricing</a>
            <a href="#docs" className="text-sm font-medium text-gray-600 hover:text-gray-900">Documentation</a>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-gray-900">Sign In</Link>
            <Link to="/dashboard" className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-16 md:pt-32 md:pb-24 overflow-hidden relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-indigo-50 rounded-full blur-3xl opacity-50 -z-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1 max-w-2xl text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold uppercase tracking-wide mb-6">
                <Zap className="w-3 h-3" />
                <span>v2.0 Now Available with AI Optimization</span>
              </div>
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight mb-6">
                Instant Universal Checkout for <span className="text-indigo-600">Developers</span>
              </h1>
              <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                Add multi-gateway payments to your Laravel or Node app in minutes. 
                Our AI actively optimizes your checkout flow for higher conversion.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <Link to="/dashboard" className="px-8 py-4 bg-indigo-600 text-white rounded-xl text-base font-bold hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-200 hover:-translate-y-1 flex items-center gap-2">
                  Start Building Free <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="#docs" className="px-8 py-4 bg-white border border-gray-200 text-gray-700 rounded-xl text-base font-bold hover:bg-gray-50 transition-colors">
                  Read Documentation
                </a>
              </div>
              <div className="mt-8 flex items-center justify-center lg:justify-start gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> No credit card required</span>
                <span className="flex items-center gap-1"><Check className="w-4 h-4 text-green-500" /> 5-minute setup</span>
              </div>
            </div>

            {/* Code Snippet Visual */}
            <div className="flex-1 w-full max-w-xl lg:max-w-none">
              <div className="relative rounded-2xl bg-gray-900 shadow-2xl overflow-hidden border border-gray-800">
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-800/50 border-b border-gray-800">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <div className="ml-2 text-xs text-gray-500 font-mono">CheckoutController.php</div>
                </div>
                <div className="p-6 overflow-x-auto">
                  <pre className="text-sm font-mono text-gray-300 leading-relaxed">
                    <span className="text-purple-400">use</span> <span className="text-blue-300">UniCheckout\Client</span>;<br/><br/>
                    <span className="text-purple-400">$session</span> = <span className="text-yellow-300">Client</span>::<span className="text-blue-400">create</span>([<br/>
                    &nbsp;&nbsp;<span className="text-green-400">'items'</span> =&gt; [[<span className="text-green-400">'price'</span> =&gt; <span className="text-orange-300">9900</span>]],<br/>
                    &nbsp;&nbsp;<span className="text-green-400">'gateways'</span> =&gt; [<span className="text-green-400">'stripe'</span>, <span className="text-green-400">'paypal'</span>],<br/>
                    &nbsp;&nbsp;<span className="text-green-400">'ai_optimize'</span> =&gt; <span className="text-blue-300">true</span><br/>
                    ]);<br/><br/>
                    <span className="text-purple-400">return</span> redirect(<span className="text-purple-400">$session</span>-&gt;<span className="text-blue-300">url</span>);
                  </pre>
                </div>
                {/* AI Badge Overlay */}
                <div className="absolute bottom-6 right-6 bg-indigo-600 text-white px-4 py-2 rounded-lg text-xs font-bold shadow-lg flex items-center gap-2 animate-bounce">
                  <Zap className="w-4 h-4" /> AI Optimization Active
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Onboarding Flow */}
      <section id="how-it-works" className="py-24 bg-white relative">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Launch in 4 simple steps</h2>
              <p className="text-gray-600 text-lg">
                We've optimized the developer experience to get you from signup to revenue in record time.
              </p>
            </div>
            
            <div className="relative">
                {/* Connector Line (Desktop) */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 border-t-2 border-dashed border-gray-200 -z-10 -translate-y-1/2 lg:mx-16 lg:w-[calc(100%-8rem)]"></div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                    {/* Step 1 */}
                    <div className="relative flex flex-col items-center text-center group">
                        <div className="w-16 h-16 bg-white border-2 border-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm mb-6 group-hover:border-indigo-600 group-hover:shadow-indigo-100 group-hover:shadow-lg transition-all z-10">
                            <Key className="w-8 h-8" />
                        </div>
                        <div className="absolute -top-4 -right-4 bg-gray-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 border-white">1</div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Get API Key</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Sign up and generate your secure production & sandbox keys instantly from the dashboard.
                        </p>
                    </div>

                    {/* Step 2 */}
                    <div className="relative flex flex-col items-center text-center group">
                         <div className="w-16 h-16 bg-white border-2 border-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm mb-6 group-hover:border-indigo-600 group-hover:shadow-indigo-100 group-hover:shadow-lg transition-all z-10">
                            <Settings className="w-8 h-8" />
                        </div>
                         <div className="absolute -top-4 -right-4 bg-gray-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 border-white">2</div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Configure Session</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Define your cart items, currency, branding colors, and supported gateways (Stripe/PayPal/COD).
                        </p>
                    </div>

                    {/* Step 3 */}
                    <div className="relative flex flex-col items-center text-center group">
                         <div className="w-16 h-16 bg-white border-2 border-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm mb-6 group-hover:border-indigo-600 group-hover:shadow-indigo-100 group-hover:shadow-lg transition-all z-10">
                            <Sparkles className="w-8 h-8" />
                        </div>
                         <div className="absolute -top-4 -right-4 bg-gray-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 border-white">3</div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">AI Optimization</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Our AI scans your config for UX blockers, missing fields, and fraud risks before you deploy.
                        </p>
                    </div>

                    {/* Step 4 */}
                    <div className="relative flex flex-col items-center text-center group">
                         <div className="w-16 h-16 bg-white border-2 border-indigo-100 rounded-2xl flex items-center justify-center text-indigo-600 shadow-sm mb-6 group-hover:border-indigo-600 group-hover:shadow-indigo-100 group-hover:shadow-lg transition-all z-10">
                            <Code2 className="w-8 h-8" />
                        </div>
                         <div className="absolute -top-4 -right-4 bg-gray-900 text-white w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold border-2 border-white">4</div>
                        <h3 className="text-lg font-bold text-gray-900 mb-2">Copy & Deploy</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">
                            Paste the generated snippet into your codebase. You're ready to accept payments.
                        </p>
                    </div>
                </div>
                
                <div className="mt-16 text-center">
                    <Link to="/create" className="inline-flex items-center gap-2 text-indigo-600 font-bold hover:text-indigo-800 transition-colors">
                        <PlayCircle className="w-5 h-5" /> Walk through the flow in our Sandbox
                    </Link>
                </div>
            </div>
         </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything you need to accept payments</h2>
            <p className="text-gray-600 text-lg">
              Stop building payment forms from scratch. UniCheckout handles the UI, validation, taxes, and gateway routing.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Universal Gateways</h3>
              <p className="text-gray-600 leading-relaxed">
                Switch between Stripe, PayPal, Razorpay, and COD instantly with one line of code. No separate integrations required.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">AI Optimization</h3>
              <p className="text-gray-600 leading-relaxed">
                Our Gemini-powered engine analyzes your checkout config in real-time to suggest UX improvements and fraud checks.
              </p>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Fraud Protection</h3>
              <p className="text-gray-600 leading-relaxed">
                Built-in 3DS support and risk analysis. We automatically flag suspicious transactions before they hit your gateway.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Simple, transparent pricing</h2>
            <p className="text-gray-600 text-lg">Start for free, upgrade as you scale.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Free Tier */}
            <div className="p-8 rounded-2xl border border-gray-200 bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Developer</h3>
              <div className="text-4xl font-extrabold text-gray-900 mb-6">$0<span className="text-base font-medium text-gray-500">/mo</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-500" /> Up to 50 transactions/mo</li>
                <li className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-500" /> Stripe & PayPal support</li>
                <li className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-500" /> Basic AI suggestions</li>
              </ul>
              <Link to="/dashboard" className="block w-full py-3 px-4 bg-gray-50 text-gray-900 font-bold text-center rounded-xl hover:bg-gray-100 transition-colors">Start Free</Link>
            </div>

            {/* Pro Tier */}
            <div className="p-8 rounded-2xl border-2 border-indigo-600 bg-white relative shadow-2xl transform md:-translate-y-4">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">Most Popular</div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Startup</h3>
              <div className="text-4xl font-extrabold text-gray-900 mb-6">$29<span className="text-base font-medium text-gray-500">/mo</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-500" /> 1,000 transactions/mo</li>
                <li className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-500" /> All Gateways (incl. COD)</li>
                <li className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-500" /> Advanced AI Optimization</li>
                <li className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-500" /> Custom Branding</li>
              </ul>
              <Link to="/dashboard" className="block w-full py-3 px-4 bg-indigo-600 text-white font-bold text-center rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200">Get Started</Link>
            </div>

            {/* Enterprise Tier */}
            <div className="p-8 rounded-2xl border border-gray-200 bg-white">
              <h3 className="text-xl font-bold text-gray-900 mb-2">Scale</h3>
              <div className="text-4xl font-extrabold text-gray-900 mb-6">$99<span className="text-base font-medium text-gray-500">/mo</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-500" /> Unlimited transactions</li>
                <li className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-500" /> Priority Support</li>
                <li className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-500" /> White-label Checkouts</li>
                <li className="flex items-center gap-2 text-sm text-gray-600"><Check className="w-4 h-4 text-green-500" /> 99.99% SLA</li>
              </ul>
              <Link to="/dashboard" className="block w-full py-3 px-4 bg-gray-50 text-gray-900 font-bold text-center rounded-xl hover:bg-gray-100 transition-colors">Contact Sales</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Code2 className="w-6 h-6 text-indigo-400" />
            <span className="font-bold text-lg">UniCheckout</span>
          </div>
          <div className="text-gray-400 text-sm">
            &copy; 2024 UniCheckout Inc. All rights reserved.
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Twitter</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">GitHub</a>
            <a href="#" className="text-gray-400 hover:text-white transition-colors">Discord</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;