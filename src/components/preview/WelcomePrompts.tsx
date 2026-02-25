"use client";

import { useState, useEffect } from "react";
import { useChat } from "@/lib/contexts/chat-context";
import { ArrowRight, Sparkles } from "lucide-react";

function AnalyticsMini() {
  return (
    <div className="bg-gray-950 h-full p-5 flex flex-col gap-4">
      <div className="flex justify-between items-center">
        <span className="text-gray-400 text-xl font-semibold uppercase tracking-widest">Analytics</span>
        <span className="text-gray-600 text-lg">Last 30 days</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: "Revenue", value: "$48.2k", change: "+12.3%", color: "text-green-400" },
          { label: "Users",   value: "2,340",  change: "+8.1%",  color: "text-green-400" },
          { label: "Growth",  value: "18.4%",  change: "↑ trend", color: "text-blue-400" },
        ].map(k => (
          <div key={k.label} className="bg-gray-900 rounded-xl p-3">
            <p className="text-gray-500 text-base">{k.label}</p>
            <p className="text-white font-bold text-2xl">{k.value}</p>
            <p className={`text-lg ${k.color}`}>{k.change}</p>
          </div>
        ))}
      </div>
      <div className="flex items-end gap-1.5 flex-1">
        {[40,65,45,80,55,90,70,85,60,95,75,88].map((h, i) => (
          <div key={i} className="flex-1 bg-blue-600 rounded-t opacity-80"
               style={{ height: `${h}%` }} />
        ))}
      </div>
    </div>
  );
}

function LoginMini() {
  return (
    <div className="bg-white h-full p-6 flex flex-col justify-center">
      <p className="text-gray-900 font-bold text-3xl mb-1">Welcome back</p>
      <p className="text-gray-500 text-xl mb-5">Sign in to your account</p>
      <div className="space-y-3">
        <div>
          <p className="text-gray-600 text-base mb-1">Email</p>
          <div className="border border-gray-200 rounded-xl px-4 py-2.5 text-xl text-gray-400 bg-gray-50">
            john@example.com
          </div>
        </div>
        <div>
          <p className="text-gray-600 text-base mb-1">Password</p>
          <div className="border border-gray-200 rounded-xl px-4 py-2.5 text-xl text-gray-400 bg-gray-50">
            ••••••••
          </div>
        </div>
        <div className="bg-blue-600 text-white text-xl font-semibold rounded-xl px-4 py-3 text-center mt-2">
          Sign In
        </div>
      </div>
      <p className="text-center text-lg text-gray-400 mt-4">
        No account? <span className="text-blue-600">Sign Up</span>
      </p>
    </div>
  );
}

function ProductMini() {
  return (
    <div className="bg-white h-full flex flex-col">
      <div className="bg-gradient-to-br from-purple-100 to-pink-100 flex-1 flex items-center justify-center">
        <div className="bg-gradient-to-br from-purple-400 to-pink-400 rounded-3xl w-20 h-20 opacity-90" />
      </div>
      <div className="p-4">
        <p className="text-gray-900 font-bold text-2xl">Air Max Pro 2024</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-yellow-400 text-2xl">★★★★</span>
          <span className="text-gray-300 text-2xl">★</span>
          <span className="text-gray-400 text-lg">(128)</span>
        </div>
        <div className="flex items-center justify-between mt-3">
          <span className="text-gray-900 font-bold text-3xl">$129.99</span>
          <div className="bg-blue-600 text-white text-xl font-semibold rounded-xl px-4 py-2">
            Add to Cart
          </div>
        </div>
      </div>
    </div>
  );
}

function TableMini() {
  const rows = [
    { name: "Alice J.",  status: "Active",  amt: "$1,200", sc: "bg-green-100 text-green-700" },
    { name: "Bob S.",    status: "Pending", amt: "$850",   sc: "bg-amber-100 text-amber-700" },
    { name: "Carol D.",  status: "Active",  amt: "$2,100", sc: "bg-green-100 text-green-700" },
  ];
  return (
    <div className="bg-white h-full flex flex-col">
      <div className="px-4 py-3 border-b">
        <div className="border border-gray-200 rounded-xl px-3 py-2 text-xl text-gray-400 flex gap-2">
          <span>🔍</span><span>Search...</span>
        </div>
      </div>
      <div className="grid grid-cols-3 px-4 py-2.5 border-b bg-gray-50">
        {["Name ↕", "Status", "Amount"].map(h => (
          <span key={h} className="text-gray-500 text-lg font-semibold">{h}</span>
        ))}
      </div>
      {rows.map(r => (
        <div key={r.name} className="grid grid-cols-3 px-4 py-2.5 border-b items-center">
          <span className="text-gray-800 text-xl font-medium">{r.name}</span>
          <span className={`text-lg rounded-full px-2 py-0.5 w-fit ${r.sc}`}>{r.status}</span>
          <span className="text-gray-600 text-xl">{r.amt}</span>
        </div>
      ))}
    </div>
  );
}

function HeroMini() {
  return (
    <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 h-full flex flex-col items-center justify-center text-center px-6 gap-3">
      <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 rounded-full px-4 py-1">
        <span className="text-blue-400 text-xl">✦ New</span>
        <span className="text-blue-300 text-xl">v2.0 released</span>
      </div>
      <p className="text-white font-black text-4xl leading-tight">
        Build 10x<br />faster with AI
      </p>
      <p className="text-blue-200 text-xl opacity-80">
        The modern platform for shipping UI faster than ever
      </p>
      <div className="flex gap-3">
        <div className="bg-white text-gray-900 text-xl font-bold rounded-xl px-5 py-2.5">
          Get Started →
        </div>
        <div className="border border-white/20 text-white text-xl rounded-xl px-5 py-2.5">
          Watch Demo
        </div>
      </div>
    </div>
  );
}

function SettingsMini() {
  const navItems = ["Profile", "Security", "Notifications", "Privacy"];
  const toggles = [
    { label: "Email alerts",       on: true },
    { label: "Push notifications", on: false },
    { label: "Weekly digest",      on: true },
  ];
  return (
    <div className="bg-white h-full flex">
      <div className="w-32 border-r bg-gray-50 p-2 flex flex-col gap-1">
        {navItems.map((item, i) => (
          <div key={item}
               className={`px-3 py-2 rounded-lg text-xl ${i === 2
                 ? "bg-blue-600 text-white font-semibold"
                 : "text-gray-600"}`}>
            {item}
          </div>
        ))}
      </div>
      <div className="flex-1 p-4">
        <p className="text-gray-900 font-bold text-2xl mb-3">Notifications</p>
        {toggles.map(t => (
          <div key={t.label} className="flex items-center justify-between py-2.5 border-b border-gray-100">
            <span className="text-gray-600 text-xl">{t.label}</span>
            <div className={`w-10 h-6 rounded-full flex items-center px-1
                            ${t.on ? "bg-blue-500 justify-end" : "bg-gray-200 justify-start"}`}>
              <div className="w-4 h-4 bg-white rounded-full shadow" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const TEMPLATES = [
  {
    title: "Analytics Dashboard",
    prompt: "Build an analytics dashboard with KPI cards showing revenue, users, and growth metrics, plus a bar chart",
    Preview: AnalyticsMini,
  },
  {
    title: "Login Form",
    prompt: "Create a sign-in form with email and password fields, a Sign In button, and a Sign Up link",
    Preview: LoginMini,
  },
  {
    title: "Product Card",
    prompt: "Design a product card with an image area, title, star rating, price, and an Add to Cart button",
    Preview: ProductMini,
  },
  {
    title: "Data Table",
    prompt: "Build a data table with a search bar, sortable column headers, and colored status badges on each row",
    Preview: TableMini,
  },
  {
    title: "Landing Hero",
    prompt: "Create a dark gradient landing page hero with a badge, bold headline, subtitle, and two CTA buttons",
    Preview: HeroMini,
  },
  {
    title: "Settings Page",
    prompt: "Build a settings page with a sidebar nav, an active Notifications section, and toggle switches",
    Preview: SettingsMini,
  },
];

export function WelcomePrompts() {
  const { setInput } = useChat();
  const [activeIdx, setActiveIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setActiveIdx(i => (i + 1) % TEMPLATES.length), 2500);
    return () => clearInterval(id);
  }, [paused]);

  return (
    <div className="h-full flex flex-col items-center justify-center bg-neutral-950
                    px-6 py-8 select-none overflow-y-auto">
      {/* Header */}
      <div className="flex flex-col items-center text-center mb-6">
        <div className="w-10 h-10 rounded-xl bg-neutral-800 flex items-center justify-center mb-3">
          <Sparkles className="w-5 h-5 text-neutral-300" />
        </div>
        <h2 className="text-white font-semibold text-lg mb-1">Start with a template</h2>
        <p className="text-neutral-500 text-sm">Click any card to pre-fill the prompt</p>
      </div>

      {/* 2×3 card grid */}
      <div className="grid grid-cols-2 gap-3 w-full max-w-lg">
        {TEMPLATES.map(({ title, prompt, Preview }, i) => (
          <button
            key={title}
            onClick={() => { setInput(prompt); setPaused(true); setActiveIdx(-1); }}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className={`group rounded-xl bg-neutral-900 border text-left overflow-hidden
                        transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl
                        hover:shadow-black/40
                        ${i === activeIdx
                          ? "border-neutral-500 shadow-lg shadow-black/30"
                          : "border-neutral-800 hover:border-neutral-600"}`}
          >
            {/* Scaled mini-preview */}
            <div className="overflow-hidden" style={{ height: 130 }}>
              <div
                className="pointer-events-none"
                style={{
                  width: "200%",
                  height: 260,
                  transform: "scale(0.5)",
                  transformOrigin: "top left",
                }}
              >
                <Preview />
              </div>
            </div>

            {/* Label row */}
            <div className="px-3 py-2.5 border-t border-neutral-800 flex items-center
                            justify-between bg-neutral-900">
              <span className="text-neutral-200 text-sm font-medium">{title}</span>
              <ArrowRight className="w-3.5 h-3.5 text-neutral-600 group-hover:text-neutral-400
                                     transition-colors" />
            </div>
          </button>
        ))}
      </div>

      {/* Footer */}
      <p className="text-neutral-700 text-xs mt-6">
        — or describe your own idea in the chat —
      </p>
    </div>
  );
}
