import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { Users, Building, Award, Clock } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Counter = ({ value, suffix = "" }: { value: number, suffix?: string }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { damping: 50, stiffness: 100 });
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [motionValue, isInView, value]);

  useEffect(() => {
    springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toString() + suffix;
      }
    });
  }, [springValue, suffix]);

  return <span ref={ref} />;
};

const Stats = () => {
  const { t } = useTranslation();
  const stats = [
    { icon: <Building className="w-8 h-8" />, value: 50, suffix: '+', label: t('stats.projects') },
    { icon: <Users className="w-8 h-8" />, value: 1200, suffix: '+', label: t('stats.clients') },
    { icon: <Clock className="w-8 h-8" />, value: 15, suffix: '', label: t('stats.experience') },
    { icon: <Award className="w-8 h-8" />, value: 10, suffix: '', label: t('stats.awards') },
  ];

  return (
    <div className="bg-primary-900 py-20 text-white relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary-400 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 20 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true }} 
              transition={{ duration: 0.5, delay: index * 0.1 }} 
              className="flex flex-col items-center p-6 rounded-2xl hover:bg-white/5 transition-colors duration-300 border border-transparent hover:border-white/10"
            >
              <div className="bg-gradient-to-br from-primary-500 to-primary-700 p-4 rounded-full mb-4 shadow-lg shadow-primary-900/50 text-white">
                {stat.icon}
              </div>
              <h3 className="text-4xl md:text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-300">
                <Counter value={stat.value} suffix={stat.suffix} />
              </h3>
              <p className="text-primary-200 text-lg font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;
