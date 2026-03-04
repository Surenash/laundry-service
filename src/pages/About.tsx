import React from 'react';
import TrustBar from '../components/TrustBar';
import WhyUs from '../components/WhyUs';
import TrustData from '../components/TrustData';

export default function About() {
    return (
        <>
            <div className="bg-slate-50 py-16 md:py-24">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 tracking-tight">
                        About Laundry<span className="text-[#0044FF]">Service</span>
                    </h1>
                    <p className="text-xl text-slate-600 leading-relaxed font-medium">
                        We're on a mission to completely eliminate laundry day from your life, giving you back your time with zero hassle.
                    </p>
                </div>
            </div>
            <TrustBar />
            <WhyUs />
            <TrustData />
        </>
    );
}
