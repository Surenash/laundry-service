import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

const steps = [
  {
    id: 1,
    title: 'Schedule',
    description: 'Pick a 1-hour window that fits your life.',
    image: 'https://images.unsplash.com/photo-1512428559087-560fa5ceab42?auto=format&fit=crop&q=80&w=800', // Dark sleek phone 
  },
  {
    id: 2,
    title: 'The Bag-it Rule',
    description: "No counting needed. Just put your clothes in a bag; we'll do the rest.",
    image: 'https://images.unsplash.com/photo-1626806787426-5910811b6325?auto=format&fit=crop&q=80&w=800', // Blue washing machine/laundry aesthetic
  },
  {
    id: 3,
    title: 'Fresh Return',
    description: 'Delivered to your door, perfectly folded, within 24 hours.',
    image: 'https://images.unsplash.com/photo-1573883430060-14eb5ca76029?auto=format&fit=crop&q=80&w=800', // Neatly folded blue garments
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              className="relative overflow-hidden bg-slate-900 rounded-[2.5rem] p-8 md:p-10 min-h-[380px] flex flex-col group hover:shadow-2xl hover:shadow-[#0044FF]/10 transition-shadow"
            >
              {/* Image Background */}
              <div className="absolute top-0 right-0 bottom-0 w-[75%] md:w-[65%] z-0 overflow-hidden rounded-r-[2.5rem]">
                <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/60 to-transparent z-10" />
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover object-right opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                />
              </div>

              {/* Content Overlay */}
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <ArrowRight className="w-6 h-6 text-slate-400 group-hover:text-white group-hover:translate-x-2 transition-all duration-300" />
                </div>

                <div className="mt-auto pt-20">
                  <h3 className="text-3xl font-bold text-white mb-3 tracking-tight pr-4">
                    {step.title}
                  </h3>
                  <p className="text-slate-400 font-medium leading-relaxed max-w-[220px]">
                    {step.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
