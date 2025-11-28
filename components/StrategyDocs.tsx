import React from 'react';
import { Rocket, Target, Users, BarChart, Server, CheckSquare } from 'lucide-react';

const StrategyDocs: React.FC = () => {
  return (
    <div className="max-w-5xl mx-auto p-8 space-y-12 pb-24">
      {/* Header */}
      <div className="border-b border-gray-200 pb-8">
        <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">Phase 3: Launch Strategy & MVP</h1>
        <p className="text-lg text-gray-600 max-w-3xl">
          Comprehensive roadmap for the MVP launch, marketing assets, and monetization strategy.
        </p>
      </div>

      {/* 1. MVP Checklist */}
      <section>
        <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600">
                <CheckSquare className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">1. MVP Features Checklist</h2>
        </div>
        
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-gray-200">
                <div className="p-6">
                    <h3 className="font-bold text-gray-900 mb-4">Core Functionality</h3>
                    <ul className="space-y-3">
                        {['Session Builder UI', 'Stripe & PayPal Integration', 'Hosted Checkout Page', 'Webhook Dispatcher', 'AI Suggestion Engine'].map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                <input type="checkbox" checked readOnly className="mt-1 rounded text-indigo-600 focus:ring-indigo-500" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="p-6">
                     <h3 className="font-bold text-gray-900 mb-4">Launch Essentials</h3>
                     <ul className="space-y-3">
                        {['Developer Onboarding Flow', 'Sandbox/Test Mode', 'Documentation Portal', 'Email Transaction Receipts', 'Error Logging (Sentry)'].map((item, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                                <input type="checkbox" checked={i < 3} readOnly className="mt-1 rounded text-indigo-600 focus:ring-indigo-500" />
                                <span>{item}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
      </section>

      {/* 2. Marketing & Growth */}
      <section>
         <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-pink-100 rounded-lg text-pink-600">
                <Rocket className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">2. Marketing & Growth Plan</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3">Launch Channels</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-orange-500" /> Product Hunt (Goal: Top 5)</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-blue-500" /> Laravel News / Laracasts</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-black" /> X (Twitter) #BuildInPublic</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-purple-500" /> IndieHackers Community</li>
                </ul>
            </div>
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3">Content Strategy</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> "How to Integrate Stripe in 5 mins"</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> "Optimizing Checkout Conversion with AI"</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-green-500" /> Video: Building a SaaS Checkout</li>
                </ul>
            </div>
             <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
                <h3 className="font-bold text-gray-900 mb-3">Email Sequences</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gray-400" /> Day 0: Welcome + API Key</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gray-400" /> Day 3: "Did you know AI can fix your checkout?"</li>
                    <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-gray-400" /> Day 7: Case Study (Social Proof)</li>
                </ul>
            </div>
        </div>
      </section>

      {/* 3. Tech GTM */}
      <section>
        <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-amber-100 rounded-lg text-amber-600">
                <Server className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">3. Technical Go-to-Market</h2>
        </div>
        <div className="bg-gray-50 p-6 rounded-2xl border border-gray-200">
             <div className="grid md:grid-cols-2 gap-8">
                 <div>
                     <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-4">Infrastructure</h4>
                     <ul className="space-y-3">
                         <li className="flex items-center justify-between text-sm bg-white p-3 rounded border border-gray-200">
                             <span>Hosting</span>
                             <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">Vercel (FE) + Render (BE)</span>
                         </li>
                         <li className="flex items-center justify-between text-sm bg-white p-3 rounded border border-gray-200">
                             <span>Database</span>
                             <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">Supabase (PostgreSQL)</span>
                         </li>
                         <li className="flex items-center justify-between text-sm bg-white p-3 rounded border border-gray-200">
                             <span>Billing</span>
                             <span className="font-mono text-xs bg-gray-100 px-2 py-1 rounded">Stripe Billing</span>
                         </li>
                     </ul>
                 </div>
                 <div>
                     <h4 className="font-bold text-gray-900 text-sm uppercase tracking-wide mb-4">Key Metrics to Track</h4>
                     <div className="space-y-3">
                         <div className="bg-white p-3 rounded border border-gray-200">
                             <div className="flex justify-between items-center mb-1">
                                 <span className="text-sm font-medium">Activation Rate</span>
                                 <BarChart className="w-4 h-4 text-gray-400" />
                             </div>
                             <p className="text-xs text-gray-500">Signups who generate &ge; 1 Checkout Session</p>
                         </div>
                         <div className="bg-white p-3 rounded border border-gray-200">
                             <div className="flex justify-between items-center mb-1">
                                 <span className="text-sm font-medium">AI Adoption</span>
                                 <Target className="w-4 h-4 text-gray-400" />
                             </div>
                             <p className="text-xs text-gray-500">% of sessions using AI suggested optimizations</p>
                         </div>
                     </div>
                 </div>
             </div>
        </div>
      </section>

      {/* 4. Onboarding Engagement */}
      <section>
        <div className="flex items-center gap-3 mb-6">
            <div className="p-2 bg-blue-100 rounded-lg text-blue-600">
                <Users className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900">4. Beta User Engagement Plan</h2>
        </div>
        <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <p className="text-gray-600 mb-6">Strategy for the first 100 users to ensure high retention and feedback.</p>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-1">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-3">1</div>
                    <h4 className="font-bold text-gray-900">Manual Onboarding</h4>
                    <p className="text-sm text-gray-600 mt-2">Personally email the first 50 signups. Offer a 15-min implementation call to help them set up.</p>
                </div>
                <div className="flex-1">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-3">2</div>
                    <h4 className="font-bold text-gray-900">"Founder's Club"</h4>
                    <p className="text-sm text-gray-600 mt-2">Offer lifetime discount (50% off) for users who provide detailed feedback or report bugs.</p>
                </div>
                <div className="flex-1">
                    <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold mb-3">3</div>
                    <h4 className="font-bold text-gray-900">Rapid Iteration</h4>
                    <p className="text-sm text-gray-600 mt-2">Commit to fixing critical bugs within 24h. Maintain a public changelog to show momentum.</p>
                </div>
            </div>
        </div>
      </section>

    </div>
  );
};

export default StrategyDocs;
