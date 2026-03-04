import React from 'react';
import { CalendarClock, ShoppingBag, Truck } from 'lucide-react';
import { motion } from 'motion/react';

const steps = [
  {
    id: 1,
    title: 'Schedule',
    description: 'Pick a 1-hour window that fits your life.',
    icon: CalendarClock,
    color: 'text-[#0044FF]',
    bg: 'bg-[#E6F0FF]',
  },
  {
    id: 2,
    title: 'The Bag-it Rule',
    description: "No counting needed. Just put your clothes in a bag; we'll do the rest.",
    icon: ShoppingBag,
    color: 'text-emerald-600',
    bg: 'bg-[#CDE5D2]',
  },
  {
    id: 3,
    title: 'Fresh Return',
    description: 'Delivered to your door, perfectly folded, within 24 hours.',
    icon: Truck,
    color: 'text-emerald-700',
    bg: 'bg-[#EAF5E9]',
  },
];

export default function ProcessSteps() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            Laundry day is now a <span className="text-[#0044FF]">60-second task.</span>
          </h2>
          <p className="text-lg text-slate-500 font-medium">
            Zero effort. Zero friction. Just clean clothes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-slate-100 -z-10" />

          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="relative flex flex-col items-center text-center group"
            >
              <div className={`w-24 h-24 rounded-[32px] ${step.bg} flex items-center justify-center mb-6 shadow-sm border border-slate-100 group-hover:scale-110 transition-transform duration-300`}>
                <step.icon className={`w-10 h-10 ${step.color}`} strokeWidth={1.5} />
              </div>
              
              <div className="absolute top-0 right-1/4 -mt-4 -mr-4 w-8 h-8 rounded-full bg-white border-2 border-slate-100 flex items-center justify-center text-sm font-bold text-slate-400 z-10 shadow-sm">
                {step.id}
              </div>

              <h3 className="text-xl font-bold text-slate-900 mb-3">{step.title}</h3>
              <p className="text-slate-500 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
