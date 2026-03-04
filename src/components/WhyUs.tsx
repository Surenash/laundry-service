import React from 'react';
import { Leaf, MessageCircleHeart, ShieldCheck, UserCheck } from 'lucide-react';
import { motion } from 'motion/react';

const features = [
  {
    icon: Leaf,
    title: 'Eco-Friendly',
    description: 'We use biodegradable detergents and plastic-free hangers.',
    color: 'text-emerald-600',
    bg: 'bg-[#CDE5D2]',
  },
  {
    icon: MessageCircleHeart,
    title: 'Real Humans',
    description: 'Need help? Chat with our team in London, not a bot.',
    color: 'text-[#0044FF]',
    bg: 'bg-[#E6F0FF]',
  },
  {
    icon: ShieldCheck,
    title: 'Quality Guarantee',
    description: 'Not happy? We re-clean it for free. No questions asked.',
    color: 'text-emerald-700',
    bg: 'bg-[#EAF5E9]',
  },
  {
    icon: UserCheck,
    title: 'Vetted Professionals',
    description: 'All collections are made by our background-checked drivers in branded vehicles.',
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
];

export default function WhyUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
            The Personal Touch
          </h2>
          <p className="text-lg text-slate-500 font-medium">
            Because your clothes deserve better than average.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="bg-white rounded-[32px] p-8 hover:shadow-md transition-shadow border border-slate-100 shadow-sm"
            >
              <div className={`w-16 h-16 rounded-2xl ${feature.bg} flex items-center justify-center mb-6`}>
                <feature.icon className={`w-8 h-8 ${feature.color}`} strokeWidth={1.5} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-500 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
