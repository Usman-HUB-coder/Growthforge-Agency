"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Calendar, Clock, Check, ArrowRight, User, Briefcase, FileText } from "lucide-react";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";
import LiveChat from "@/components/shared/LiveChat";

const timeSlots = ["09:00 AM", "10:30 AM", "01:00 PM", "02:30 PM", "04:00 PM"];

export default function ContactPage() {
  // Leads Form State
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [service, setService] = useState("seo");
  const [submittingLead, setSubmittingLead] = useState(false);
  const [leadSuccess, setLeadSuccess] = useState(false);

  // Booking Form State
  const [bookingDate, setBookingDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  // Lead Submission
  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) return;

    setSubmittingLead(true);
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          phone,
          company,
          message,
          value: service === "web-development" ? 4500 : service === "seo" ? 1200 : 1500,
          source: "Contact Form"
        })
      });

      if (res.ok) {
        setLeadSuccess(true);
        setName("");
        setEmail("");
        setPhone("");
        setCompany("");
        setMessage("");
      }
    } catch (error) {
      console.error("Error submitting lead", error);
    } finally {
      setSubmittingLead(false);
    }
  };

  // Booking submission
  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !selectedSlot) return;

    setBookingLoading(true);
    setTimeout(() => {
      setBookingLoading(false);
      setBookingSuccess(true);
    }, 1200);
  };

  return (
    <>
      <Header />
      
      {/* Page Hero */}
      <section className="relative pt-32 pb-16 bg-neutral-950 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0c0c0c_1px,transparent_1px),linear-gradient(to_bottom,#0c0c0c_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-60" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4 relative z-10">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">Connect</span>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight">Partner With GrowthForge</h1>
          <p className="text-neutral-400 max-w-xl mx-auto text-sm sm:text-base">
            Request a growth audit or schedule a live consultation with our campaign leads.
          </p>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-20 bg-white dark:bg-neutral-950 text-neutral-900 dark:text-white transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Side: Agency Details & Map (Col span 4) */}
            <div className="lg:col-span-4 space-y-8">
              <div className="space-y-6">
                <h3 className="text-xl font-bold">Office Information</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                  Have questions about our SEO or PPC services? Give us a call or send an inquiry.
                </p>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex items-center space-x-3.5">
                  <div className="h-9 w-9 rounded-lg border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500">
                    <Mail size={16} />
                  </div>
                  <div>
                    <span className="font-semibold block">Email</span>
                    <a href="mailto:hello@growthforge.com" className="text-neutral-500 hover:underline">hello@growthforge.com</a>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5">
                  <div className="h-9 w-9 rounded-lg border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500">
                    <Phone size={16} />
                  </div>
                  <div>
                    <span className="font-semibold block">Phone Support</span>
                    <a href="tel:+15550199" className="text-neutral-500 hover:underline">+1 (555) 0199</a>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5">
                  <div className="h-9 w-9 rounded-lg border border-neutral-200 dark:border-neutral-800 flex items-center justify-center text-neutral-500">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <span className="font-semibold block">Headquarters</span>
                    <span className="text-neutral-500">22 Vercel Way, Suite 400, San Francisco, CA</span>
                  </div>
                </div>
              </div>

              {/* Map Mockup */}
              <div className="p-1 rounded-2xl border border-neutral-200 dark:border-neutral-900 bg-neutral-50 dark:bg-neutral-900 overflow-hidden relative h-48 flex items-center justify-center text-center shadow-inner">
                <div className="absolute inset-0 bg-neutral-950/5 dark:bg-white/5 bg-[radial-gradient(circle_8px_at_8px_8px,rgba(0,0,0,0.1)_1px,transparent_0)] bg-[size:16px_16px] pointer-events-none" />
                <div className="space-y-2 relative z-10 p-4">
                  <MapPin size={28} className="mx-auto text-neutral-400 dark:text-neutral-600" />
                  <h4 className="text-xs font-bold">San Francisco, California</h4>
                  <p className="text-[10px] text-neutral-500">Latitude: 37.7749&deg; N | Longitude: 122.4194&deg; W</p>
                </div>
              </div>
            </div>

            {/* Middle: Leads form (Col span 4) */}
            <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/10 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2">Request Campaign Audit</h3>
                <p className="text-xs text-neutral-550 dark:text-neutral-400 mb-6 leading-relaxed">
                  Send details about your domain and service requirements to get a custom roadmap report.
                </p>

                {leadSuccess ? (
                  <div className="p-6 rounded-2xl glass text-center space-y-4 my-6">
                    <div className="h-10 w-10 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check size={20} />
                    </div>
                    <h4 className="text-sm font-bold">Proposal Request Received</h4>
                    <p className="text-[11px] text-neutral-550 dark:text-neutral-400 leading-relaxed">
                      Thank you! Our SEO/PPC leads are reviewing your message and will update you shortly.
                    </p>
                    <button
                      onClick={() => setLeadSuccess(false)}
                      className="text-[10px] font-semibold underline text-neutral-500 hover:text-black dark:hover:text-white"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="John Doe"
                        className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Email</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john@company.com"
                        className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Company</label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Acme Corp"
                        className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white focus:border-black dark:focus:border-white text-neutral-900 dark:text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Service Requested</label>
                      <select
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-white dark:bg-neutral-900 text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white text-neutral-900 dark:text-white"
                      >
                        <option value="seo">SEO Optimization</option>
                        <option value="ppc">PPC Advertising</option>
                        <option value="web-development">Web Development</option>
                        <option value="branding">Brand Style Identity</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Message</label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Explain your goals..."
                        className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-transparent text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white focus:border-black dark:focus:border-white text-neutral-900 dark:text-white resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submittingLead}
                      className="w-full py-2.5 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-semibold flex items-center justify-center space-x-1.5 shadow hover:opacity-90 transition-opacity disabled:opacity-75 cursor-pointer"
                    >
                      {submittingLead ? (
                        <span className="h-4 w-4 border-2 border-neutral-400 border-t-white dark:border-t-black animate-spin rounded-full" />
                      ) : (
                        <>
                          <span>Submit Request</span>
                          <ArrowRight size={12} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Right: Booking Calendar (Col span 4) */}
            <div className="lg:col-span-4 p-6 sm:p-8 rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/10 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold mb-2">Book Discovery Call</h3>
                <p className="text-xs text-neutral-550 dark:text-neutral-400 mb-6 leading-relaxed">
                  Select a convenient slot to schedule an interactive video briefing with our growth strategist.
                </p>

                {bookingSuccess ? (
                  <div className="p-6 rounded-2xl glass text-center space-y-4 my-6">
                    <div className="h-10 w-10 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto">
                      <Check size={20} />
                    </div>
                    <h4 className="text-sm font-bold">Call Scheduled!</h4>
                    <p className="text-[11px] text-neutral-550 dark:text-neutral-400 leading-relaxed">
                      Your invitation has been sent to your email. We look forward to reviewing your campaign.
                    </p>
                    <button
                      onClick={() => {
                        setBookingSuccess(false);
                        setBookingDate("");
                        setSelectedSlot("");
                      }}
                      className="text-[10px] font-semibold underline text-neutral-500 hover:text-black dark:hover:text-white"
                    >
                      Book Another Date
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleBookingSubmit} className="space-y-5">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">Select Date</label>
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        min={new Date().toISOString().split("T")[0]}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full py-2 px-3 rounded-lg border border-neutral-300 dark:border-neutral-850 bg-white dark:bg-neutral-900 text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white text-neutral-900 dark:text-white"
                      />
                    </div>

                    {bookingDate && (
                      <div className="space-y-2">
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400">Select Timeslot (EST)</label>
                        <div className="grid grid-cols-2 gap-2">
                          {timeSlots.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={`py-2 text-center rounded-lg border text-[11px] font-medium transition-all cursor-pointer ${
                                selectedSlot === slot
                                  ? "bg-neutral-950 border-neutral-950 text-white dark:bg-white dark:border-white dark:text-black"
                                  : "border-neutral-250 text-neutral-500 hover:border-black dark:border-neutral-800 dark:text-neutral-400 dark:hover:border-white"
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={bookingLoading || !bookingDate || !selectedSlot}
                      className="w-full py-2.5 px-4 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs font-semibold flex items-center justify-center space-x-1.5 shadow hover:opacity-90 transition-opacity disabled:opacity-50 cursor-pointer"
                    >
                      {bookingLoading ? (
                        <span className="h-4 w-4 border-2 border-neutral-400 border-t-white dark:border-t-black animate-spin rounded-full" />
                      ) : (
                        <>
                          <span>Schedule Audit Meeting</span>
                          <Clock size={12} />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </div>

          </div>
        </div>
      </section>

      <LiveChat />
      <Footer />
    </>
  );
}
