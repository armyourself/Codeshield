import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  Lock, 
  Terminal, 
  Code, 
  CheckCircle, 
  Cpu, 
  Zap, 
  Globe, 
  ChevronDown, 
  ChevronUp, 
  ArrowRight,
  Github,
  Twitter,
  Linkedin,
  Server
} from 'lucide-react';

const App = () => {
  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-green-500 selection:text-black overflow-x-hidden">
      {/* Navbar is excluded as per request */}
      
      <HeroSection />
      <StatsSection />
      <FeatureScrollSection />
      <HowItWorksSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <FooterSection />
    </div>
  );
};

/* --- Hero Section --- */
const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-green-900/20 via-[#050505] to-[#050505]"></div>
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-green-500/10 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px]"></div>
        
        {/* Floating Code Symbols (mimicking math symbols in video) */}
        <FloatingElement symbol="< />" top="20%" left="15%" delay="0s" />
        <FloatingElement symbol="{ }" top="60%" left="10%" delay="2s" />
        <FloatingElement symbol="if()" top="30%" right="20%" delay="1s" />
        <FloatingElement symbol="404" top="70%" right="15%" delay="3s" />
        <FloatingElement symbol="0x1" top="15%" right="40%" delay="1.5s" />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center max-w-5xl">
        <div className="inline-block mb-4 px-4 py-1 rounded-full border border-green-500/30 bg-green-500/10 backdrop-blur-md">
          <span className="text-green-400 text-sm font-medium tracking-wide">
            Our Code, Your Security
          </span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight">
          No Vulnerabilities Left Behind <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
            Conquer the Threats
          </span>
        </h1>
        
        <p className="text-gray-400 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          We provide enterprise-grade static analysis and real-time monitoring for developers. 
          Identify bugs before deployment and secure your infrastructure without compromising speed.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="px-8 py-4 bg-green-500 text-black font-bold rounded-full hover:bg-green-400 transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(34,197,94,0.4)] flex items-center gap-2">
            Start Scanning <ArrowRight size={20} />
          </button>
          <button className="px-8 py-4 bg-transparent border border-gray-600 text-white font-bold rounded-full hover:border-green-500 hover:text-green-500 transition-all">
            Free Audit
          </button>
        </div>

        {/* Hero Dashboard Preview */}
        <div className="mt-20 relative mx-auto max-w-4xl opacity-90 hover:opacity-100 transition-opacity duration-500">
          <div className="absolute -inset-1 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl blur opacity-20"></div>
          <div className="relative bg-[#0a0a0a] border border-gray-800 rounded-xl p-4 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 mb-4 border-b border-gray-800 pb-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <div className="ml-4 text-xs text-gray-500 font-mono">codeshield_cli — scan complete</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
              <div className="col-span-2 space-y-2">
                <div className="h-2 w-3/4 bg-gray-800 rounded animate-pulse"></div>
                <div className="h-2 w-1/2 bg-gray-800 rounded animate-pulse"></div>
                <div className="h-2 w-5/6 bg-gray-800 rounded animate-pulse"></div>
                <div className="mt-4 p-3 bg-green-900/10 border border-green-500/20 rounded text-green-400 font-mono text-sm">
                  &gt; No critical vulnerabilities found.<br/>
                  &gt; 12 warnings fixed automatically.
                </div>
              </div>
              <div className="hidden md:block bg-gray-900/50 rounded p-3">
                 <div className="flex items-center justify-center h-full">
                    <Shield size={48} className="text-green-500/50" />
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const FloatingElement = ({ symbol, top, left, right, delay }) => (
  <div 
    className="absolute text-green-500/20 font-mono text-4xl font-bold animate-float pointer-events-none select-none"
    style={{ top, left, right, animationDelay: delay }}
  >
    {symbol}
  </div>
);

/* --- Stats Section --- */
const StatsSection = () => {
  return (
    <section className="py-20 bg-[#050505] border-y border-gray-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <StatCard value="$400B+" label="Assets Secured" />
          <StatCard value="15K+" label="Repositories Scanned" />
          <StatCard value="150+" label="Enterprise Clients" />
          <StatCard value="0.2s" label="Avg Scan Latency" />
        </div>
      </div>
    </section>
  );
};

const StatCard = ({ value, label }) => (
  <div className="group p-6 bg-[#0a0a0a] border border-gray-800 rounded-lg hover:border-green-500/50 transition-colors duration-300 relative overflow-hidden">
    <div className="absolute top-0 right-0 p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_10px_rgba(34,197,94,1)]"></div>
    </div>
    <h3 className="text-4xl font-bold text-white mb-2 group-hover:text-green-400 transition-colors">{value}</h3>
    <p className="text-gray-500 font-medium">{label}</p>
    <div className="absolute bottom-0 left-0 h-1 w-0 bg-green-500 group-hover:w-full transition-all duration-500"></div>
  </div>
);

/* --- Feature Scroll Section --- */
const FeatureScrollSection = () => {
  return (
    <section className="py-24 overflow-hidden relative">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050505] to-[#080808]"></div>
      
      {/* Scrolling Text */}
      <div className="relative flex overflow-x-hidden mb-20">
        <div className="py-4 animate-marquee whitespace-nowrap">
          <span className="text-8xl font-black text-transparent text-stroke-2 mx-4 opacity-20">START SECURING</span>
          <span className="text-8xl font-black text-green-500 mx-4">START SECURING</span>
          <span className="text-8xl font-black text-transparent text-stroke-2 mx-4 opacity-20">START SECURING</span>
          <span className="text-8xl font-black text-green-500 mx-4">START SECURING</span>
        </div>
        <div className="absolute top-0 py-4 animate-marquee2 whitespace-nowrap">
          <span className="text-8xl font-black text-transparent text-stroke-2 mx-4 opacity-20">START SECURING</span>
          <span className="text-8xl font-black text-green-500 mx-4">START SECURING</span>
          <span className="text-8xl font-black text-transparent text-stroke-2 mx-4 opacity-20">START SECURING</span>
          <span className="text-8xl font-black text-green-500 mx-4">START SECURING</span>
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center gap-16">
        <div className="md:w-1/2">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Stop losing data.<br />
            <span className="text-green-400">Join us and start shipping.</span>
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Traditional security tools slow you down. CodeShield integrates directly into your CI/CD pipeline, offering real-time protection that scales with your codebase.
          </p>
          <ul className="space-y-4">
             {['Zero-day threat detection', 'Automated patch suggestions', 'Compliance ready (SOC2, HIPAA)'].map((item, i) => (
               <li key={i} className="flex items-center gap-3 text-gray-300">
                 <CheckCircle className="text-green-500" size={20} />
                 {item}
               </li>
             ))}
          </ul>
        </div>
        
        <div className="md:w-1/2 relative">
          <div className="absolute inset-0 bg-green-500/20 blur-3xl rounded-full"></div>
          <div className="relative bg-[#0c0c0c] border border-gray-800 rounded-2xl p-8 hover:scale-[1.02] transition-transform duration-300">
             <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-bold">Live Monitoring</h3>
                <span className="flex items-center gap-2 text-green-400 text-sm bg-green-900/20 px-3 py-1 rounded-full">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span> Active
                </span>
             </div>
             <div className="space-y-4">
                {[1, 2, 3].map((_, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 bg-[#111] rounded-lg border border-gray-800/50">
                    <div className="p-2 bg-gray-800 rounded text-green-400">
                      <Terminal size={20} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white">Injection Attempt Blocked</div>
                      <div className="text-xs text-gray-500">IP: 192.168.1.{100 + i} • {i * 2} mins ago</div>
                    </div>
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* --- How It Works Section --- */
const HowItWorksSection = () => {
  const steps = [
    { num: "01", title: "Connect Repos", desc: "Link your GitHub or GitLab repositories in one click." },
    { num: "02", title: "Auto-Scan", desc: "Our AI engine analyzes code patterns for 500+ vulnerability types." },
    { num: "03", title: "Secure & Deploy", desc: "Receive instant PR comments and merge with confidence." }
  ];

  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">How does it work?</h2>
          <p className="text-gray-400">Your pathway to professional grade security</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, idx) => (
            <div key={idx} className="relative p-8 bg-[#0a0a0a] border border-gray-800 rounded-xl hover:border-green-500/30 transition-all group">
              <div className="text-6xl font-bold text-gray-800 mb-6 group-hover:text-green-500/20 transition-colors">
                {step.num}
              </div>
              <h3 className="text-xl font-bold mb-3 text-white group-hover:text-green-400 transition-colors">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.desc}</p>
              
              {/* Connecting Line */}
              {idx !== steps.length - 1 && (
                <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-[1px] bg-gray-800 z-10"></div>
              )}
            </div>
          ))}
        </div>
        
        {/* Visual representation of the process */}
        <div className="mt-20 p-1 bg-gradient-to-r from-gray-800 via-green-900 to-gray-800 rounded-2xl">
          <div className="bg-black rounded-xl overflow-hidden relative h-64 md:h-96 flex items-center justify-center">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
            <div className="text-center z-10">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-green-500 rounded-full shadow-[0_0_50px_rgba(34,197,94,0.6)] mb-6 animate-pulse">
                <Lock size={40} className="text-black" />
              </div>
              <h3 className="text-2xl font-bold">System Secured</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* --- Pricing Section --- */
const PricingSection = () => {
  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Best prices in the industry</h2>
          <p className="text-gray-400">Choose your security program and account size.</p>
        </div>

        {/* Pricing Tiers styled like the video cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <PricingCard tier="Copper" price="Free" highlight={false} features={['1 Project', 'Basic Scan', 'Community Support']} />
          <PricingCard tier="Bronze" price="$29/mo" highlight={false} features={['5 Projects', 'Daily Scans', 'Email Support']} />
          <PricingCard tier="Silver" price="$99/mo" highlight={true} features={['Unlimited Projects', 'Real-time Scan', 'Priority Support']} />
          <PricingCard tier="Gold" price="$299/mo" highlight={false} features={['Enterprise', 'Custom Audit', 'Dedicated Agent']} />
        </div>
      </div>
    </section>
  );
};

const PricingCard = ({ tier, price, highlight, features }) => (
  <div className={`relative p-6 rounded-xl border flex flex-col h-full transition-transform hover:-translate-y-2 duration-300 ${highlight ? 'bg-[#0c1a10] border-green-500 shadow-[0_0_30px_rgba(34,197,94,0.1)]' : 'bg-[#0a0a0a] border-gray-800 hover:border-gray-600'}`}>
    {highlight && (
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-green-500 text-black text-xs font-bold px-3 py-1 rounded-full uppercase">
        Best Value
      </div>
    )}
    <h3 className={`text-xl font-bold mb-2 ${highlight ? 'text-green-400' : 'text-gray-300'}`}>{tier}</h3>
    <div className="text-3xl font-bold text-white mb-6">{price}</div>
    
    <div className="space-y-4 mb-8 flex-grow">
      {features.map((feat, i) => (
        <div key={i} className="flex items-center gap-3 text-sm text-gray-400">
          <div className={`w-1.5 h-1.5 rounded-full ${highlight ? 'bg-green-500' : 'bg-gray-600'}`}></div>
          {feat}
        </div>
      ))}
    </div>

    <button className={`w-full py-3 rounded-lg font-bold text-sm transition-colors ${highlight ? 'bg-green-500 text-black hover:bg-green-400' : 'bg-gray-800 text-white hover:bg-gray-700'}`}>
      Choose {tier}
    </button>
  </div>
);

/* --- Testimonials Section --- */
const TestimonialsSection = () => {
  return (
    <section className="py-24 bg-[#050505] border-t border-gray-900 overflow-hidden">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold mb-12 text-left">Here you can find <br/> our reviews</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ReviewCard name="Sarah J." role="DevOps Lead" text="CodeShield caught a critical SQL injection vulnerability that three other tools missed. Absolute lifesaver." />
          <ReviewCard name="Mike T." role="CTO @ TechFlow" text="The integration was seamless. We were up and running in 10 minutes. The UI is just beautiful." />
          <ReviewCard name="David B." role="Frontend Dev" text="Finally a security tool that doesn't look like it was built in 1990. Fast, efficient, and actually helpful." />
        </div>
      </div>
    </section>
  );
};

const ReviewCard = ({ name, role, text }) => (
  <div className="p-6 bg-[#0a0a0a] rounded-xl border border-gray-800 hover:border-gray-700 transition-colors">
    <div className="flex items-center gap-1 mb-4">
       {[1,2,3,4,5].map(i => <div key={i} className="w-4 h-4 bg-green-500 rounded-sm"></div>)}
    </div>
    <p className="text-gray-300 mb-6 text-sm leading-relaxed">"{text}"</p>
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center text-green-500 font-bold">
        {name[0]}
      </div>
      <div>
        <div className="text-sm font-bold text-white">{name}</div>
        <div className="text-xs text-gray-500">{role}</div>
      </div>
    </div>
  </div>
);

/* --- FAQ Section --- */
const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  
  const faqs = [
    { q: "Are there any hidden fees?", a: "No. Our pricing is transparent. You pay for the plan you choose, with no unexpected charges for bandwidth or storage." },
    { q: "Can I have multiple projects?", a: "Yes! Even on our Copper plan you can manage a single project. Silver and Gold plans offer unlimited project capabilities." },
    { q: "What does 'Real-time Scan' mean?", a: "CodeShield integrates into your IDE and CI/CD. As soon as you save a file or push code, we scan it instantly for vulnerabilities." },
    { q: "Do you support custom enterprise contracts?", a: "Absolutely. Contact our sales team for tailored solutions, dedicated support, and on-premise deployment options." }
  ];

  return (
    <section className="py-24 bg-[#050505]">
      <div className="container mx-auto px-6 max-w-4xl">
        <h2 className="text-4xl font-bold mb-12">Answers to the most <br /> frequently asked questions</h2>
        
        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className="border-b border-gray-800 last:border-0">
              <button 
                className="w-full py-6 flex items-center justify-between text-left focus:outline-none group"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className={`text-lg font-medium transition-colors ${openIndex === idx ? 'text-green-400' : 'text-gray-300 group-hover:text-white'}`}>
                  {faq.q}
                </span>
                <span className={`transition-transform duration-300 ${openIndex === idx ? 'rotate-180 text-green-400' : 'text-gray-500'}`}>
                  <ChevronDown />
                </span>
              </button>
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === idx ? 'max-h-48 opacity-100 pb-6' : 'max-h-0 opacity-0'}`}>
                <p className="text-gray-400 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* --- Footer Section --- */
const FooterSection = () => {
  return (
    <footer className="bg-black py-20 border-t border-gray-900">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-16 bg-[#0a0a0a] p-10 rounded-2xl border border-gray-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-[80px]"></div>
          
          <div className="relative z-10 mb-6 md:mb-0">
            <h2 className="text-3xl font-bold text-white mb-2">Ready to secure your code?</h2>
            <p className="text-gray-400">Join thousands of developers trusting CodeShield.</p>
          </div>
          
          <div className="relative z-10 flex gap-4">
             <button className="px-6 py-3 bg-green-500 text-black font-bold rounded-lg hover:bg-green-400 transition-colors">
               Get Started
             </button>
             <button className="px-6 py-3 border border-gray-700 text-white font-bold rounded-lg hover:border-white transition-colors">
               Join Discord
             </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 border-b border-gray-900 pb-12">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Shield className="text-green-500" />
              <span className="text-xl font-bold text-white">CodeShield</span>
            </div>
            <p className="text-gray-500 text-sm">
              Your capital, your success. <br/>
              Secure your future with us.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Programs</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="hover:text-green-400 cursor-pointer">Copper Phase</li>
              <li className="hover:text-green-400 cursor-pointer">Bronze Phase</li>
              <li className="hover:text-green-400 cursor-pointer">Silver Phase</li>
              <li className="hover:text-green-400 cursor-pointer">Gold Phase</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">About us</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="hover:text-green-400 cursor-pointer">Blog</li>
              <li className="hover:text-green-400 cursor-pointer">FAQ</li>
              <li className="hover:text-green-400 cursor-pointer">Documentation</li>
              <li className="hover:text-green-400 cursor-pointer">Careers</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm text-gray-500">
              <li className="hover:text-green-400 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-green-400 cursor-pointer">Terms & Conditions</li>
              <li className="hover:text-green-400 cursor-pointer">Cookies</li>
              <li className="hover:text-green-400 cursor-pointer">Risk Warning</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
          <p>© 2024 CodeShield. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
             <Github className="w-5 h-5 hover:text-green-500 cursor-pointer transition-colors" />
             <Twitter className="w-5 h-5 hover:text-green-500 cursor-pointer transition-colors" />
             <Linkedin className="w-5 h-5 hover:text-green-500 cursor-pointer transition-colors" />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default App;