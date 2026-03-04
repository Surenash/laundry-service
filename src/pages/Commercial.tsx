import React from 'react';
import { Building2, Umbrella, ShieldCheck, Mail, ArrowRight } from 'lucide-react';

interface Props {
    openBooking?: () => void;
}

export default function Commercial({ openBooking }: Props) {
    return (
        <>
            <div className="bg-slate-900 text-white pt-40 pb-24 relative overflow-hidden -mt-24 md:-mt-32">
                {/* Video Background */}
                <div className="absolute inset-0 z-0 overflow-hidden">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover scale-[1.0] mix-blend-overlay opacity-40"
                    >
                        <source src="/video/black.mp4" type="video/mp4" />
                    </video>
                </div>

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-8 border border-white/20">
                        <Building2 className="w-5 h-5 text-blue-400" />
                        <span className="text-sm font-semibold tracking-wider uppercase text-blue-50">B2B Services</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold mb-6 tracking-tight leading-tight">
                        Commercial Laundry for <br className="hidden md:block" />
                        <span className="text-blue-400">London's Best Businesses</span>
                    </h1>
                    <p className="text-xl text-slate-300 font-medium max-w-2xl mx-auto mb-10">
                        Dedicated service for Airbnbs, boutique hotels, spas, and clinics. Volume pricing with zero headaches.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button
                            onClick={openBooking}
                            className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center group"
                        >
                            Get a Custom Quote
                            <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <a
                            href="mailto:commercial@laundryservice.com"
                            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg transition-all flex items-center justify-center"
                        >
                            Email Our Team
                        </a>
                    </div>
                </div>
            </div>

            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Umbrella className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Airbnb & Short Lets</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Fast turnarounds between guests. We supply fresh linens and towels so you never miss a booking.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <ShieldCheck className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Spas & Clinics</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Hygiene-certified cleaning processes prioritizing sterilization and premium softness for your clients.
                            </p>
                        </div>
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                <Building2 className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-3">Corporate Offices</h3>
                            <p className="text-slate-600 leading-relaxed">
                                Perk programs for your employees. We pick up directly from your reception desk.
                            </p>
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
