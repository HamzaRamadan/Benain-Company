import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, PenTool, HeartHandshake, Wallet } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const Features = () => {
  const { t } = useTranslation();
  
  const features = [
    { icon: <ShieldCheck className="w-10 h-10 text-white" />, title: t('features.f1_title'), description: t('features.f1_desc'), color: "from-blue-500 to-blue-600" },
    { icon: <PenTool className="w-10 h-10 text-white" />, title: t('features.f2_title'), description: t('features.f2_desc'), color: "from-purple-500 to-purple-600" },
    { icon: <Wallet className="w-10 h-10 text-white" />, title: t('features.f3_title'), description: t('features.f3_desc'), color: "from-emerald-500 to-emerald-600" },
    { icon: <HeartHandshake className="w-10 h-10 text-white" />, title: t('features.f4_title'), description: t('features.f4_desc'), color: "from-orange-500 to-orange-600" }
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
  };

  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-4xl font-bold mb-4 text-gray-900">{t('features.title')}</h2>
          <div className="w-24 h-1 bg-primary-600 mx-auto rounded-full"></div>
        </motion.div>

        <motion.div 
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div 
              key={index} 
              variants={item}
              whileHover={{ y: -10 }}
              className="p-8 rounded-3xl bg-white border border-gray-100 shadow-lg hover:shadow-2xl transition-all duration-300 group"
            >
              <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mx-auto mb-6 transform group-hover:rotate-6 transition-transform duration-300 shadow-md`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Features;
