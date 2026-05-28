"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// =========================================
// REAL WORKING OPENAI API ROUTE
// Create this file:
// /app/api/legal-ai/route.js
// =========================================
//
// import OpenAI from "openai";
//
// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });
//
// export async function POST(req) {
//   try {
//     const body = await req.json();
//
//     const completion = await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "system",
//           content:
//             "You are LexAI, an elite Indian AI legal assistant inspired by Claude AI. You help users understand Indian legal procedures professionally and clearly.",
//         },
//         {
//           role: "user",
//           content: body.prompt,
//         },
//       ],
//       temperature: 0.7,
//     });
//
//     return Response.json({
//       response: completion.choices[0].message.content,
//     });
//
//   } catch (error) {
//     console.log(error);
//
//     return Response.json({
//       response:
//         "LexAI is temporarily unavailable right now. Please try again shortly.",
//     });
//   }
// }
//
// =========================================
// ALSO CREATE .env.local FILE
// =========================================
// OPENAI_API_KEY=your_openai_api_key_here
// =========================================

export default function LegalMarketplaceHomepage() {
  const [legalIssue, setLegalIssue] = useState("");
  const [city, setCity] = useState("");
  const [selectedService, setSelectedService] = useState("All Services");
  const [aiLoading, setAiLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState("home");
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState([]);

const messagesEndRef = useRef(null);

useEffect(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
  });
}, [chatMessages]);

  const handleSearch = async () => {
    setCurrentPage("ai");

    const firstPrompt = `User Legal Issue: ${legalIssue || "General Legal Help"}
User City: ${city || "India"}

Act as a premium Indian AI legal assistant like a combination of Claude AI and a professional advocate. Explain legal guidance in simple language, mention possible legal options, precautions, required documents, approximate timelines, and suggest next steps. Speak professionally but naturally.`;

const userMessage = {
  role: "user",
  text: `
Legal Issue: ${legalIssue || "General Legal Help"}

City: ${city || "India"}

Please guide me regarding this legal matter.
`,
};
 
 setChatMessages((prev) => [...prev, userMessage]);

    try {
      setAiLoading(true);

      const response = await fetch("/api/legal-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: firstPrompt,
        }),
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      setChatMessages([
        userMessage,
        {
          role: "assistant",
          text: data.response,
        },
      ]);
    } catch (error) {
      setChatMessages([
        userMessage,
        {
          role: "assistant",
          text:
            "LexAI demo mode active. Your OpenAI backend is not connected yet, but the interface is working correctly. Add your OpenAI API key in .env.local to enable real AI responses.",
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const sendMessage = async (messageText) => {
    if (!messageText) return;

    const userMessage = {
      role: "user",
      text: messageText,
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setChatInput("");

    try {
      setAiLoading(true);

      const response = await fetch("/api/legal-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt: `You are an elite Indian AI legal assistant. User city: ${city || "India"}. User question: ${messageText}`,
        }),
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: data.response,
        },
      ]);
    } catch (error) {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "LexAI demo mode active. Your OpenAI API is not connected yet, but the interface is functioning properly.",
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  };

  const startAIConsultation = async () => {
    setCurrentPage("ai");
    try {
      setAiLoading(true);

      const userMessage = {
        role: "user",
        text:
          legalIssue ||
          "I need legal guidance regarding my legal situation.",
      };

      setChatMessages((prev) => [...prev, userMessage]);

      const response = await fetch("/api/legal-ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          issue: legalIssue,
          city,
        }),
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();

      const aiResponse = {
        role: "assistant",
        text:
          data.response ||
          "Our AI assistant recommends speaking with a verified lawyer for this matter.",
      };

      setChatMessages((prev) => [...prev, aiResponse]);
    } catch (error) {
      setChatMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text:
            "LexAI demo mode active. Configure your OpenAI API route and .env.local file to enable live AI responses.",
        },
      ]);
    } finally {
      setAiLoading(false);
    }
  };
  const services = [
    "Divorce Lawyers",
    "Property Lawyers",
    "Criminal Lawyers",
    "Corporate Lawyers",
    "Immigration Lawyers",
    "Startup Lawyers",
  ];

  const lawyers = [
    {
      name: "Aman Verma",
      city: "Delhi",
      exp: "12 Years",
      rating: "4.9",
      specialty: "Corporate Law",
    },
    {
      name: "Simran Kaur",
      city: "Chandigarh",
      exp: "8 Years",
      rating: "4.8",
      specialty: "Family Law",
    },
    {
      name: "Rahul Mehta",
      city: "Mumbai",
      exp: "15 Years",
      rating: "5.0",
      specialty: "Criminal Law",
    },
  ];

  return (
    <AnimatePresence mode="wait">
      {currentPage === "home" ? (
        <motion.div
          key="home"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97, filter: "blur(20px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen bg-[#d9d9d6] text-black overflow-hidden relative"
        >
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-zinc-300/70 blur-[120px] rounded-[999px]" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-zinc-400/40 blur-[120px] rounded-[999px]" />
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/30 backdrop-blur-xl sticky top-0 z-50 bg-white/35">
        <div className="text-2xl font-bold tracking-tight">
          Lex<span className="text-emerald-500">India</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm text-black/55">
          <a href="#">Home</a>
          <a href="#">Find Lawyers</a>
          <a href="#">Legal AI</a>
          <a href="#">Blogs</a>
          <a href="#">Contact</a>
        </div>

        <button className="bg-emerald-500 hover:bg-emerald-400 transition px-5 py-2 rounded-[999px] text-sm font-medium">
          Get Consultation
        </button>
      </nav>

      {/* HERO */}
      <section className="relative px-6 md:px-16 pt-24 pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-zinc-200/70 via-transparent to-zinc-300/60 blur-3xl" />

        <div className="relative max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-[999px] bg-white/25 border border-white/30 text-sm mb-6 backdrop-blur-xl">
              India’s AI-Powered Legal Platform
            </div>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight">
              Find the Best
              <span className="block text-emerald-500">Lawyers Near You</span>
            </h1>

            <p className="mt-6 text-lg text-black/55 max-w-xl leading-relaxed">
              Connect instantly with verified lawyers across India.
              Book consultations, get legal guidance, and use our AI
              assistant for instant legal help.
            </p>

            <div className="mt-10 bg-white/25 border border-white/30 backdrop-blur-[32px] rounded-[32px] p-4 shadow-[0_20px_80px_rgba(120,120,120,0.15)]">
              <div className="grid md:grid-cols-3 gap-3">
                <input
                  value={legalIssue}
                  onChange={(e) => setLegalIssue(e.target.value)}
                  placeholder="Legal issue"
                  className="bg-white/35 border border-white/30 rounded-[24px] px-4 py-3 outline-none"
                />
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="City"
                  className="bg-white/35 border border-white/30 rounded-[24px] px-4 py-3 outline-none"
                />
                

                <button
                  onClick={handleSearch}
                  className="bg-emerald-500 hover:bg-emerald-400 transition rounded-[24px] px-4 py-3 font-semibold"
                >
                  Search
                </button>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3 text-sm text-black/45">
              <span className="px-4 py-2 bg-white/20 rounded-[999px]">
                10,000+ Lawyers
              </span>
              <span className="px-4 py-2 bg-white/20 rounded-[999px]">
                250+ Cities
              </span>
              <span className="px-4 py-2 bg-white/20 rounded-[999px]">
                AI Legal Assistant
              </span>
            </div>
          </div>

          {/* GLASS CARD */}
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-500/20 blur-3xl rounded-[999px]" />

            <div className="relative bg-white/25 border border-white/30 backdrop-blur-[40px] rounded-[40px] p-8 shadow-[0_30px_120px_rgba(100,100,100,0.18)]">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold">AI Legal Assistant</h3>
                  <p className="text-black/45 text-sm">
                    Instant legal answers
                  </p>
                </div>

                <div className="w-12 h-12 rounded-[24px] bg-emerald-500 flex items-center justify-center text-xl">
                  ⚖️
                </div>
              </div>

              <div className="space-y-4 max-h-[320px] overflow-auto pr-2">
                {chatMessages.map((message, index) => (
                  <div
                    key={index}
                    className={`rounded-[24px] p-4 border border-white/30 ${
                      message.role === "assistant"
                        ? "bg-zinc-900/80 text-white"
                        : "bg-emerald-500 text-black"
                    }`}
                  >
                    {message.text}
                  </div>
                ))}
              </div>

              <button
                onClick={startAIConsultation}
                className="w-full mt-6 bg-white text-black hover:bg-white/90 transition py-4 rounded-[24px] font-semibold disabled:opacity-50"
                disabled={aiLoading}
              >
                {aiLoading ? "Connecting AI..." : "Start AI Consultation"}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 md:px-16 py-20 border-t border-white/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12 gap-5">
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="bg-white/30 border border-white/30 rounded-[24px] px-5 py-3 backdrop-blur-[20px] outline-none max-w-[260px]"
            >
              <option>All Services</option>
              <option>Divorce Lawyers</option>
              <option>Corporate Lawyers</option>
              <option>Property Lawyers</option>
              <option>Immigration Lawyers</option>
            </select>
            <div>
              <p className="text-emerald-500 mb-3">Practice Areas</p>
              <h2 className="text-4xl font-bold">Popular Legal Services</h2>
            </div>

            <button className="text-black/45 hover:text-black transition">
              View All →
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services
              .filter((service) =>
                selectedService === "All Services"
                  ? true
                  : service === selectedService
              )
              .map((service, index) => (
             <div
               key={index}
               onClick={() => {
               setLegalIssue(`I need help with ${service}`);
               handleSearch();
             }}
                className="group bg-white/20 hover:bg-white/25 transition cursor-pointer border border-white/30 rounded-[32px] p-8 backdrop-blur-[32px]"
              >
                <div className="w-14 h-14 rounded-[24px] bg-emerald-500/20 flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition">
                  ⚖️
                </div>

                <h3 className="text-2xl font-semibold">{service}</h3>

                <p className="mt-3 text-black/45 leading-relaxed">
                  Connect with experienced verified legal professionals.
                </p>

                <button className="mt-6 text-emerald-500 font-medium">
                  Explore →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED LAWYERS */}
      <section className="px-6 md:px-16 py-24 border-t border-white/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-emerald-500 mb-4">Top Rated Lawyers</p>
            <h2 className="text-5xl font-bold">Featured Professionals</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {lawyers.map((lawyer, index) => (
              <div
                key={index}
                className="bg-gradient-to-b from-white/10 to-white/5 border border-white/30 rounded-[32px] p-8 backdrop-blur-[40px]"
              >
                <div className="flex items-center gap-5">
                  <div className="w-20 h-20 rounded-[32px] bg-emerald-500/20 flex items-center justify-center text-3xl">
                    👨‍⚖️
                  </div>

                  <div>
                    
                    <p className="text-black/45">{lawyer.specialty}</p>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 mt-8">
                  <div className="bg-white/30 rounded-[24px] p-4 border border-white/30">
                    <p className="text-black/40 text-sm">Experience</p>
                    <h4 className="font-semibold mt-1">{lawyer.exp}</h4>
                  </div>

                  <div className="bg-white/30 rounded-[24px] p-4 border border-white/30">
                    <p className="text-black/40 text-sm">Rating</p>
                    <h4 className="font-semibold mt-1">⭐ {lawyer.rating}</h4>
                  </div>

                  <div className="bg-white/30 rounded-[24px] p-4 border border-white/30">
                    <p className="text-black/40 text-sm">City</p>
                    <h4 className="font-semibold mt-1">{lawyer.city}</h4>
                  </div>
                </div>

                <button
                  onClick={() =>
                    alert(`Consultation booked in ${lawyer.city}`)
                  }
                  className="w-full mt-8 bg-emerald-500 hover:bg-emerald-400 transition py-4 rounded-[24px] font-semibold"
                >
                  Book Consultation
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="px-6 md:px-16 py-24 border-t border-white/30">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">
          {[
            ["10K+", "Verified Lawyers"],
            ["1M+", "Legal Consultations"],
            ["250+", "Indian Cities"],
            ["24/7", "AI Assistance"],
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/20 border border-white/30 rounded-[32px] p-10"
            >
              <h3 className="text-5xl font-bold text-emerald-500">
                {item[0]}
              </h3>
              <p className="mt-4 text-black/45">{item[1]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 md:px-16 py-28 border-t border-white/30">
        <div className="max-w-5xl mx-auto text-center bg-gradient-to-br from-emerald-100/50 to-sky-100/40 border border-white/30 rounded-[40px] p-16 backdrop-blur-[40px]">
          <h2 className="text-5xl font-bold leading-tight">
            Need Legal Help?
            <span className="block text-emerald-500 mt-2">
              Start Instantly.
            </span>
          </h2>

          <p className="mt-6 text-black/55 max-w-2xl mx-auto text-lg leading-relaxed">
            Get connected with India’s best lawyers and AI legal tools.
            Fast, secure, and trusted by thousands of clients.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="bg-white text-black hover:bg-white/90 transition px-8 py-4 rounded-[24px] font-semibold">
              Find Lawyers
            </button>

            <button className="bg-emerald-500 hover:bg-emerald-400 transition px-8 py-4 rounded-[24px] font-semibold">
              Talk to AI Assistant
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="px-6 md:px-16 py-16 border-t border-white/30">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
          <div>
            <div className="text-3xl font-bold">
              Lex<span className="text-emerald-500">India</span>
            </div>

            <p className="mt-5 text-black/45 leading-relaxed">
              India’s premium AI-powered legal marketplace platform.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-5">Services</h4>
            <div className="space-y-3 text-black/45">
              <p>Divorce Lawyers</p>
              <p>Corporate Lawyers</p>
              <p>Property Lawyers</p>
              <p>Immigration Lawyers</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-5">Cities</h4>
            <div className="space-y-3 text-black/45">
              <p>Delhi</p>
              <p>Mumbai</p>
              <p>Chandigarh</p>
              <p>Bangalore</p>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-5">Company</h4>
            <div className="space-y-3 text-black/45">
              <p>About</p>
              <p>Privacy Policy</p>
              <p>Terms</p>
              <p>Contact</p>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/30 text-center text-black/40 text-sm">
          © 2026 LexIndia. All rights reserved.
        </div>
      </footer>
        </motion.div>
      ) : (
        <motion.div
          key="ai"
          initial={{ opacity: 0, scale: 1.08, filter: "blur(30px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="min-h-screen bg-[#bfc2c7] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/40 via-transparent to-zinc-300/50 blur-3xl" />

          <div className="relative z-10 flex flex-col h-screen max-w-6xl mx-auto px-6 py-6">
            <motion.div
              initial={{ y: -30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="flex items-center justify-between mb-6 bg-white/20 border border-white/30 backdrop-blur-[40px] rounded-[32px] px-6 py-5"
            >
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  Lex<span className="text-emerald-500">AI</span>
                </h1>
                <p className="text-black/45 text-sm mt-1">
                  Advanced Indian Legal Intelligence
                </p>
              </div>

              <button
                onClick={() => setCurrentPage("home")}
                className="bg-white/70 hover:bg-white transition text-black px-5 py-3 rounded-[20px] backdrop-blur-[20px]"
              >
                Back
              </button>
            </motion.div>

            <div className="flex-1 overflow-auto space-y-6 px-2 pb-10">
              {chatMessages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className={`max-w-4xl ${
                    message.role === "assistant" ? "mr-auto" : "ml-auto"
                  }`}
                >
                  <div
                    className={`rounded-[34px] px-7 py-6 border border-white/30 backdrop-blur-[40px] shadow-[0_20px_80px_rgba(120,120,120,0.12)] ${
                      message.role === "assistant"
                        ? "bg-white/25"
                        : "bg-emerald-500 text-black"
                    }`}
                  >
                    <div className="text-sm mb-3 opacity-80 font-medium text-white">
                      {message.role === "assistant"
                       ? <>
                        <span className="text-black">Lex</span>
                        <span className="text-emerald-500">AI</span>
                         </>
                          : "You"}
                    </div>

                    <div className="leading-8 text-[17px] whitespace-pre-wrap text-black">
                      {message.text}
                    </div>
                  </div>
                </motion.div>
              ))}
              <div ref={messagesEndRef} />

              {aiLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="max-w-3xl mr-auto"
                >
                  <div className="bg-white/20 border border-white/30 backdrop-blur-[40px] rounded-[32px] px-7 py-6 flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                    <div className="w-3 h-3 rounded-full bg-sky-400 animate-pulse delay-150" />
                    <div className="w-3 h-3 rounded-full bg-zinc-500 animate-pulse delay-300" />
                    <span className="ml-3 text-black/50">
                      LexAI is thinking...
                    </span>
                  </div>
                </motion.div>
              )}
            </div>

            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 bg-white/20 border border-white/30 backdrop-blur-[40px] rounded-[36px] p-4 flex items-center gap-4"
            >
              <textarea
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask anything about Indian law..."
                className="flex-1 bg-transparent outline-none resize-none text-[17px] text-black placeholder:text-black/50 px-4 py-3"
                rows={1}
              />

              <button
                onClick={() => sendMessage(chatInput)}
                className="bg-emerald-500 hover:bg-emerald-400 transition px-7 py-4 rounded-[24px] font-semibold"
              >
                Send
              </button>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
